# Base image with TensorFlow CPU (Linux)
ARG BASE_IMAGE=tensorflow/tensorflow:2.16.1
FROM ${BASE_IMAGE}

# Avoid interactive prompts and set UTF-8 locale
ENV DEBIAN_FRONTEND=noninteractive \
    PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

# System dependencies (minimal)
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential \
    git \
    && rm -rf /var/lib/apt/lists/*

# Set workdir
WORKDIR /app

# Install Python dependencies (without installing TensorFlow again)
COPY docker/requirements.docker.txt /tmp/requirements.docker.txt
RUN pip install --no-cache-dir -U pip \
    && pip install --no-cache-dir -r /tmp/requirements.docker.txt

# Copy project files
COPY . /app

# Default environment variables
ENV NAS_MODE=test \
    MPLBACKEND=Agg

# Expose TensorBoard port (optional)
EXPOSE 6006

# Entrypoint wrapper that dispatches to the desired command
ENTRYPOINT ["python", "docker/entrypoint.py"]