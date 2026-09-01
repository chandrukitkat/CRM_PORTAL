from pathlib import Path
from typing import List

root = Path('.').resolve()
exclude_dirs = {'.venv', 'node_modules', '__pycache__', 'migrations', 'dist', 'build', '.git'}
text_exts = {'.py', '.js', '.jsx', '.ts', '.tsx', '.json', '.html', '.css', '.md', '.txt', '.cfg', '.ini', '.toml', '.yaml', '.yml', '.scss', '.bat', '.sh'}
errors: List[str] = []

for path in root.rglob('*'):
    if not path.is_file():
        continue
    if any(part in exclude_dirs for part in path.parts):
        continue
    if path.suffix.lower() not in text_exts:
        continue
    raw = path.read_bytes()
    try:
        raw.decode('utf-8')
        continue
    except Exception:
        pass
    print('NON-UTF8', path)
    for enc in ['utf-8', 'utf-16', 'utf-16-le', 'utf-16-be', 'cp1252', 'latin-1']:
        try:
            raw.decode(enc)
            print('  decodes with', enc)
        except Exception:
            pass
    print('---')
print('DONE')
