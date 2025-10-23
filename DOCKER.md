# Docker and Docker Compose

This project includes a Docker setup to run the NAS pipeline reproducibly on Linux-based containers (works great from WSL2 on Windows).

## Prerequisites

- Docker Desktop (Windows/macOS) or Docker Engine (Linux)
- Docker Compose v2 (included in Docker Desktop)
- Dataset HDF5 files placed under `./data/full_processed`:
  - `sdr_wifi_train_full.h5`
  - `sdr_wifi_val_full.h5`
  - `sdr_wifi_test_full.h5`

## Build

```bash
# From the project root (WSL2/Linux/macOS Terminal)
docker compose build
```

For GPU (optional, requires NVIDIA + Docker GPU setup):

```bash
# Build with GPU base image
docker compose -f docker-compose.yml -f docker-compose.gpu.yml build
```

## How the entrypoint works

- The image's entrypoint runs `python docker/entrypoint.py`.
- It reads the `NAS_MODE` env var and dispatches to the right command:
  - `test` → `python run_nas.py test`
  - `search` → `python run_nas.py search`
  - `evaluate` → `python run_nas.py evaluate`
  - `pipeline` → `python run_nas.py pipeline`
  - `convert` → `python convert_nas_to_tflite.py`
- It also ensures `data/`, `results/`, `models/`, `logs/` exist and prints a quick dataset check.
- You don't have to use it: you can bypass the entrypoint and run any script directly (see below).

## Run (WSL2/Linux/macOS)

Choose a mode via the `NAS_MODE` environment variable:
- `test` (default): quick sanity test
- `search`: full Optuna NAS search (long)
- `evaluate`: evaluate the best model and generate reports
- `pipeline`: search + train best + evaluate
- `convert`: convert the final model to TFLite

Examples:

```bash
# Quick test
export NAS_MODE=test
docker compose up --remove-orphans

# Full search (long)
export NAS_MODE=search
docker compose up --remove-orphans

# Evaluate
export NAS_MODE=evaluate
docker compose up --remove-orphans

# Pipeline
export NAS_MODE=pipeline
docker compose up --remove-orphans

# Convert to TFLite
export NAS_MODE=convert
docker compose up --remove-orphans
```

GPU (if built with GPU file):

```bash
export NAS_MODE=search
docker compose -f docker-compose.yml -f docker-compose.gpu.yml up
```

## Bypass the entrypoint (optional)

Run any script directly without the entrypoint logic.

```bash
# Run evaluate directly
docker compose run --rm --entrypoint "" nas python run_nas.py evaluate

# Run a shorter search (e.g., 10 trials, 20 epochs)
docker compose run --rm --entrypoint "" nas python run_nas.py search --trials 10 --epochs 20

# Open a shell inside the container to run ad-hoc commands
docker compose run --rm --entrypoint bash nas
# or if bash isn't available
docker compose run --rm --entrypoint sh nas
```

GPU variant (combine files and bypass entrypoint):

```bash
docker compose -f docker-compose.yml -f docker-compose.gpu.yml run --rm --entrypoint "" nas python run_nas.py pipeline
```

## Volumes and Persistence

- The project directory `./` is bind-mounted to `/app` inside the container.
- Place your dataset under `./data/full_processed` on the host.
- Outputs (models, results, logs) are written under `./models`, `./results`, `./logs` on the host.

## Notes

- The container uses a TensorFlow base image and installs all other Python dependencies.
- If you modify Python files locally, the container sees changes instantly due to the bind mount.
- On first run, the image build may take several minutes to install dependencies.