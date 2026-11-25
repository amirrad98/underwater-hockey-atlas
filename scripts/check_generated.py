"""Reproduce catalog outputs in isolation and compare them with the working tree."""
from pathlib import Path
from shutil import copy2
from tempfile import TemporaryDirectory
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
GENERATORS = {
    'build_inventory.py': ['research/resource-inventory.json'],
    'import_research.py': ['src/research-data.ts', 'research/import-aliases.json'],
    'import_suppliers.py': ['src/suppliers.ts'],
}


def stale_outputs(root):
    stale = []
    with TemporaryDirectory() as work:
        stage = Path(work)
        for folder in ('src', 'research', 'scripts'):
            (stage / folder).mkdir()
        for catalog in (root / 'research').glob('uwh_*.json'):
            copy2(catalog, stage / 'research')
        for generator, outputs in GENERATORS.items():
            script = stage / 'scripts' / generator
            copy2(root / 'scripts' / generator, script)
            subprocess.run([sys.executable, str(script)], cwd=stage, stdout=subprocess.DEVNULL, check=True)
            for output in outputs:
                target = root / output
                if not target.is_file() or target.read_bytes() != (stage / output).read_bytes():
                    stale.append(output)
    return stale


if __name__ == '__main__':
    stale = stale_outputs(ROOT)
    for filename in stale:
        print(f'Stale generated output: {filename}', file=sys.stderr)
    sys.exit(bool(stale))
