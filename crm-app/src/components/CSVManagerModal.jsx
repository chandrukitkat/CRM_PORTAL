import { useState, useRef } from 'react'
import { parseCSV, generateCSV, downloadCSV, SAMPLE_CSV_CONTENT } from '../utils/csvHelper'
import { createBulkLeads } from '../api'

function CSVManagerModal({ isOpen, onClose, onImportSuccess, existingLeads = [] }) {
  const [file, setFile] = useState(null)
  const [parsedData, setParsedData] = useState([])
  const [isUploading, setIsUploading] = useState(false)
  const [error, setError] = useState('')
  const [successMsg, setSuccessMsg] = useState('')
  const [dragActive, setDragActive] = useState(false)
  const fileInputRef = useRef(null)

  if (!isOpen) return null

  const handleFileChange = (e) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) processFile(selectedFile)
  }

  const processFile = (selectedFile) => {
    setError('')
    setSuccessMsg('')
    if (!selectedFile.name.endsWith('.csv')) {
      setError('Please select a valid .csv file.')
      return
    }

    setFile(selectedFile)
    const reader = new FileReader()
    reader.onload = (event) => {
      try {
        const text = event.target.result
        const items = parseCSV(text)
        if (items.length === 0) {
          setError('No valid store or lead data found in CSV file.')
        } else {
          setParsedData(items)
        }
      } catch (err) {
        setError('Failed to parse CSV file: ' + err.message)
      }
    }
    reader.readAsText(selectedFile)
  }

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0])
    }
  }

  const handleLoadSampleCSV = () => {
    setError('')
    setSuccessMsg('')
    const items = parseCSV(SAMPLE_CSV_CONTENT)
    setParsedData(items)
    setFile({ name: 'store_data.csv (Sample)' })
  }

  const handleDownloadSampleTemplate = () => {
    downloadCSV(SAMPLE_CSV_CONTENT, 'store_data_sample.csv')
  }

  const handleExportCurrentData = () => {
    if (existingLeads.length === 0) {
      setError('No store records available to export.')
      return
    }
    const csvStr = generateCSV(existingLeads)
    downloadCSV(csvStr, `crm_store_export_${new Date().toISOString().slice(0, 10)}.csv`)
  }

  const handleRemoveRow = (index) => {
    setParsedData(prev => prev.filter((_, i) => i !== index))
  }

  const handleImportSubmit = async () => {
    if (parsedData.length === 0) return
    setIsUploading(true)
    setError('')
    setSuccessMsg('')

    try {
      await createBulkLeads(parsedData)
      setSuccessMsg(`Successfully imported ${parsedData.length} store records!`)
      setParsedData([])
      setFile(null)
      if (onImportSuccess) onImportSuccess()
    } catch (err) {
      setError('Import failed: ' + err.message)
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md animate-fade-in">
      <div className="glass-card rounded-2xl border border-white/10 w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Modal Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-white/10 bg-surface-container/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-secondary-fixed/20 border border-secondary-fixed/30 flex items-center justify-center text-secondary-fixed">
              <span className="material-symbols-outlined text-2xl">csv</span>
            </div>
            <div>
              <h3 className="font-headline-md text-headline-md text-on-surface">Store Data CSV Manager</h3>
              <p className="text-xs text-on-surface-variant">Import batch store records, preview CSV data, or export your CRM data.</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-on-surface-variant hover:text-on-surface flex items-center justify-center transition-colors"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Action Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white/5 p-4 rounded-xl border border-white/5">
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={handleDownloadSampleTemplate}
                className="px-4 py-2 rounded-lg bg-surface-container/30 border border-white/10 text-on-surface hover:bg-white/10 text-xs font-data-mono flex items-center gap-2 transition-all"
              >
                <span className="material-symbols-outlined text-sm">download</span>
                Download Sample CSV
              </button>
              <button
                onClick={handleLoadSampleCSV}
                className="px-4 py-2 rounded-lg bg-secondary-fixed/10 border border-secondary-fixed/30 text-secondary-fixed hover:bg-secondary-fixed/20 text-xs font-data-mono flex items-center gap-2 transition-all"
              >
                <span className="material-symbols-outlined text-sm">view_list</span>
                Load 10 Sample Stores
              </button>
            </div>

            <button
              onClick={handleExportCurrentData}
              className="px-4 py-2 rounded-lg bg-primary/20 border border-primary/30 text-primary hover:bg-primary/30 text-xs font-data-mono flex items-center gap-2 transition-all"
            >
              <span className="material-symbols-outlined text-sm">file_upload</span>
              Export Current ({existingLeads.length}) Stores
            </button>
          </div>

          {/* Upload Drop Zone */}
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
              dragActive
                ? 'border-secondary-fixed bg-secondary-fixed/10'
                : 'border-white/20 bg-surface-container/10 hover:border-secondary-fixed/50 hover:bg-white/5'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv"
              onChange={handleFileChange}
              className="hidden"
            />
            <span className="material-symbols-outlined text-4xl text-secondary-fixed mb-2 block">
              cloud_upload
            </span>
            <p className="text-on-surface font-semibold text-sm mb-1">
              {file ? file.name : 'Click to select or drag & drop CSV file'}
            </p>
            <p className="text-xs text-on-surface-variant">
              Supports CSV files containing fields: name, company, email, phone, stage, status, owner, estimated_value, source, notes
            </p>
          </div>

          {/* Alert Messages */}
          {error && (
            <div className="p-4 rounded-xl bg-red-500/20 border border-red-500/30 text-red-300 text-sm flex items-center gap-3">
              <span className="material-symbols-outlined">error</span>
              {error}
            </div>
          )}

          {successMsg && (
            <div className="p-4 rounded-xl bg-green-500/20 border border-green-500/30 text-green-300 text-sm flex items-center gap-3">
              <span className="material-symbols-outlined">check_circle</span>
              {successMsg}
            </div>
          )}

          {/* Parsed Preview Table */}
          {parsedData.length > 0 && (
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <h4 className="text-sm font-semibold text-on-surface flex items-center gap-2">
                  <span className="material-symbols-outlined text-secondary-fixed">preview</span>
                  Parsed Store Records Preview ({parsedData.length})
                </h4>
                <button
                  onClick={() => setParsedData([])}
                  className="text-xs text-on-surface-variant hover:text-red-400"
                >
                  Clear Data
                </button>
              </div>

              <div className="overflow-x-auto max-h-60 rounded-xl border border-white/10 bg-black/40">
                <table className="w-full text-xs text-left">
                  <thead className="bg-surface-container/40 text-on-surface-variant font-data-mono sticky top-0 backdrop-blur-md">
                    <tr>
                      <th className="p-3">#</th>
                      <th className="p-3">Store / Name</th>
                      <th className="p-3">Company</th>
                      <th className="p-3">Email</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Value</th>
                      <th className="p-3">Owner</th>
                      <th className="p-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-on-surface">
                    {parsedData.map((item, idx) => (
                      <tr key={idx} className="hover:bg-white/5 transition-colors">
                        <td className="p-3 text-on-surface-variant font-data-mono">{idx + 1}</td>
                        <td className="p-3 font-semibold text-secondary-fixed">{item.name}</td>
                        <td className="p-3">{item.company}</td>
                        <td className="p-3 text-on-surface-variant">{item.email || '—'}</td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded-full bg-white/10 text-xs">
                            {item.status || 'New'}
                          </span>
                        </td>
                        <td className="p-3 font-data-mono text-primary">{item.estimated_value || '—'}</td>
                        <td className="p-3 text-on-surface-variant">{item.owner}</td>
                        <td className="p-3 text-right">
                          <button
                            onClick={() => handleRemoveRow(idx)}
                            className="text-on-surface-variant hover:text-red-400 p-1"
                            title="Remove row"
                          >
                            <span className="material-symbols-outlined text-sm">delete</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="flex justify-end items-center gap-3 px-6 py-4 border-t border-white/10 bg-surface-container/20">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-white/10 text-on-surface-variant hover:bg-white/5 text-sm font-semibold transition-all"
          >
            Close
          </button>
          
          {parsedData.length > 0 && (
            <button
              onClick={handleImportSubmit}
              disabled={isUploading}
              className="btn-primary rounded-xl px-6 py-2.5 text-sm font-semibold flex items-center gap-2 disabled:opacity-50"
            >
              {isUploading ? (
                <>
                  <span className="material-symbols-outlined animate-spin text-sm">progress_activity</span>
                  Storing {parsedData.length} Records...
                </>
              ) : (
                <>
                  <span className="material-symbols-outlined text-sm">upload_file</span>
                  Import {parsedData.length} Store Records
                </>
              )}
            </button>
          )}
        </div>

      </div>
    </div>
  )
}

export default CSVManagerModal
