"""V16 uses the maintained dist tree. Never regenerate it with the V15 templates."""
from pathlib import Path
import subprocess
subprocess.run(['node','configure.mjs'],cwd=Path(__file__).resolve().parent,check=True)
