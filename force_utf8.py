from pathlib import Path

root = Path('.').resolve()
ignore_dirs = {'.venv', 'node_modules', '__pycache__', 'migrations', 'dist', 'build', '.git'}
text_exts = {
    '.py', '.js', '.jsx', '.ts', '.tsx', '.json', '.html', '.css', '.md', '.txt',
    '.cfg', '.ini', '.toml', '.yaml', '.yml', '.scss', '.bat', '.sh', '.env', '.json5'
}

converted = []

for path in root.rglob('*'):
    if not path.is_file():
        continue
    if any(part in ignore_dirs for part in path.parts):
        continue
    if path.suffix.lower() not in text_exts:
        continue
    raw = path.read_bytes()
    try:
        raw.decode('utf-8')
        continue
    except UnicodeDecodeError:
        pass

    text = None
    for enc in ['utf-16', 'utf-16-le', 'utf-16-be', 'cp1252', 'latin-1']:
        try:
            text = raw.decode(enc)
            break
        except UnicodeDecodeError:
            continue

    if text is None:
        continue

    path.write_text(text, encoding='utf-8')
    converted.append((path.relative_to(root), enc))

print(f'Converted {len(converted)} files to UTF-8:')
for path, enc in converted:
    print(f'- {path} from {enc}')
