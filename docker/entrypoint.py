import os
import sys
import subprocess

MODE = os.getenv("NAS_MODE", "test").strip().lower()

COMMANDS = {
    "test": ["python", "run_nas.py", "test"],
    "search": ["python", "run_nas.py", "search"],
    "evaluate": ["python", "run_nas.py", "evaluate"],
    "pipeline": ["python", "run_nas.py", "pipeline"],
    "convert": ["python", "convert_nas_to_tflite.py"],
}

if MODE not in COMMANDS:
    print(f"Unknown NAS_MODE='{MODE}'. Choose one of: {', '.join(COMMANDS.keys())}")
    sys.exit(2)

print(f"[entrypoint] Running mode: {MODE}")
print(f"[entrypoint] Working directory: {os.getcwd()}")

# Ensure expected directories exist
for d in ("data", "results", "models", "logs"):
    os.makedirs(d, exist_ok=True)

# Print dataset files for visibility
processed_dir = os.path.join("config", "..", "data", "full_processed")
print(f"[entrypoint] Looking for dataset in /app/data/full_processed")
fp = os.path.join("data", "full_processed")
if os.path.isdir(fp):
    files = os.listdir(fp)
    print("[entrypoint] Found files:", files if files else "(empty)")
else:
    print("[entrypoint] Directory not found:", fp)

# Run the selected command
sys.exit(subprocess.call(COMMANDS[MODE]))