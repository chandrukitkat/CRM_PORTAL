from pathlib import Path

root = Path(__file__).resolve().parent
exclude_dirs = {'.venv', 'node_modules', '__pycache__', 'migrations', 'dist', 'build', '.git'}
text_exts = {
    '.py', '.pyi', '.js', '.jsx', '.ts', '.tsx', '.json', '.html', '.css', '.scss', '.md', '.txt',
    '.yaml', '.yml', '.env', '.cfg', '.ini', '.toml', '.xhtml', '.xml', '.bat', '.sh', '.json5'
}
converted = []

for path in root.rglob('*'):
    if not path.is_file():
        continue
    if any(part in exclude_dirs for part in path.parts):
        continue
    if path.suffix.lower() not in text_exts:
        continue
    raw = path.read_bytes()
    if not raw:
        continue
    try:
        raw.decode('utf-8')
        continue
    except UnicodeDecodeError:
        pass
    text = None
    enc = None
    if raw.startswith(b'\xff\xfe') or raw.startswith(b'\xfe\xff'):
        try:
            text = raw.decode('utf-16')
            enc = 'utf-16'
        except UnicodeDecodeError:
            text = None
    if text is None:
        for attempt in ('utf-8', 'utf-16', 'cp1252', 'latin-1'):
            try:
                if attempt == 'utf-8':
                    text = raw.decode('utf-8')
                elif attempt == 'utf-16':
                    text = raw.decode('utf-16')
                else:
                    text = raw.decode(attempt)
                enc = attempt
                break
            except UnicodeDecodeError:
                continue
    if text is None:
        continue
    path.write_text(text, encoding='utf-8')
    converted.append((str(path.relative_to(root)), enc))

print(f'Converted {len(converted)} files to UTF-8:')
for name, enc in converted:
    print(f'- {name} ({enc})')
