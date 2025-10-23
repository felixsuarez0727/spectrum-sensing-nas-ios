# 🚀 Neural Architecture Search (NAS) for Spectrum Sensing

**Automated CNN Architecture Optimization for Wireless Spectrum Detection**

A complete Neural Architecture Search implementation for Spectrum Sensing using the **complete DeepSense dataset (100%)**, achieving optimal CNN 1D architectures with **13,412 parameters**, **98.4% accuracy**, and **0.12ms iPhone deployment**.

---

## Table of Contents

- [Run with Docker (optional)](#-run-with-docker-optional)
- [Project Overview](#-📊-project-overview)
- [Architecture Search Space](#️-architecture-search-space)
- [Optimization Strategy](#-optimization-strategy)
- [Quick Start](#-quick-start)
- [Project Structure](#-project-structure)
- [Configuration](#-configuration)
- [Final Results](#-final-results)
- [Discovered Architecture](#-discovered-architecture)
- [Evaluation Metrics](#-evaluation-metrics)
- [Usage Examples](#-usage-examples)
- [Advanced Configuration](#-advanced-configuration)
- [Monitoring and Debugging](#-monitoring-and-debugging)
- [Troubleshooting](#-troubleshooting)
- [Performance Optimization](#-performance-optimization)
- [References and Resources](#-references-and-resources)
- [Contributing](#-contributing)
- [License](#-license)
- [Acknowledgments](#-acknowledgments)
- [Project Completion Summary](#-project-completion-summary)

## � Run with Docker (optional)

Prefer containers? This repo includes a ready-to-use Docker setup for reproducible runs on Windows/macOS/Linux (CPU or GPU). See `DOCKER.md` for full instructions. Quick start on WSL2/Linux/macOS (bash):

```bash
# From the project root
docker compose build
export NAS_MODE="test"
docker compose up --remove-orphans
```

Place your dataset HDF5 files under `./data/full_processed` on the host; outputs will appear in `./models`, `./results`, and `./logs`.

## �📊 Project Overview

### 🎯 Achievements
NAS successfully discovered an ultra-efficient architecture achieving:

- **✅ Parameters**: 13,412 (92.7% reduction from 184K baseline)
- **✅ Accuracy**: 98.4% (+1.8% improvement from 96.6% baseline)  
- **✅ iPhone Latency**: 0.12ms (121x speedup from training)
- **✅ Model Size**: 0.05MB (92.7% reduction from 0.7MB)
- **✅ Mobile Deployment**: Successfully deployed on iPhone 17 Pro Max

### 📈 Final Results Comparison
| Metric | Baseline CNN | NAS Achieved | Improvement |
|--------|-------------|-------------|-------------|
| **Accuracy** | 96.6% | **98.4%** | **+1.8%** |
| **Parameters** | 184,000 | **13,412** | **-92.7%** |
| **Model Size** | 0.7MB | **0.05MB** | **-92.7%** |
| **F1-Score** | 98.5% | **99.5%** | **+1.0%** |
| **iPhone Latency** | N/A | **0.12ms** | **Real-time** |
| **Throughput** | N/A | **8,589/s** | **Mobile-ready** |

---

## 🏗️ Architecture Search Space

### 🔍 Search Parameters

#### Conv1D Layers
- **Number of layers**: 2-5 conv layers
- **Filters**: [32, 48, 64, 96, 128, 144, 160, 192]
- **Kernel sizes**: [3, 5, 7, 9]
- **Activations**: ['relu', 'leaky_relu', 'swish', 'gelu']
- **Batch normalization**: [True, False]
- **Dropout rates**: [0.1, 0.2, 0.3, 0.4, 0.5]

#### Dense Layers
- **Number of layers**: 1-3 dense layers
- **Units**: [32, 48, 64, 96, 128]
- **Dropout rates**: [0.3, 0.4, 0.5]
- **Activations**: ['relu', 'leaky_relu', 'swish']

#### Advanced Features
- **Global pooling**: ['avg', 'max', 'adaptive']
- **Skip connections**: [True, False]
- **Attention mechanisms**: [True, False]
- **Separable convolutions**: [True, False]

### ⚡ Optimization Strategy
- **Search Algorithm**: Tree-structured Parzen Estimator (TPE)
- **Pruning**: Median pruner for early stopping
- **Trials**: 100 architecture evaluations
- **Multi-objective**: Accuracy (70%) + Efficiency (20%) + Latency (10%)

---

## 🚀 Quick Start

### 1. Installation

```bash
# Clone or navigate to project directory
cd /Users/jaime07ag/Library/Mobile\ Documents/com~apple~CloudDocs/Downloads/Elva/Spectrum_Sensing_NAS

# Install dependencies
pip install -r requirements.txt

# Verify installation
python -c "import tensorflow as tf; print(f'TensorFlow: {tf.__version__}')"
python -c "import optuna; print(f'Optuna: {optuna.__version__}')"
```

### 2. Process Full Dataset (100%)

```bash
# Process complete DeepSense dataset (320K samples)
python process_full_dataset_optimized.py

# This creates:
# - data/full_processed/sdr_wifi_train_full.h5
# - data/full_processed/sdr_wifi_val_full.h5  
# - data/full_processed/sdr_wifi_test_full.h5
```

### 3. Run NAS with Full Dataset

```bash
# Run NAS optimization on 100% dataset
python run_nas_full.py

# Monitor progress
optuna-dashboard sqlite:///results/nas_study.db
```

### 4. Deploy to iPhone

```bash
# Convert model to TensorFlow Lite for iOS
python convert_nas_to_tflite.py

# Model will be copied to iOS project automatically
```

---

## 📁 Project Structure

```
Spectrum_Sensing_NAS/
├── code/                           # NAS implementation
│   ├── nas_search.py              # Main NAS optimization
│   ├── nas_evaluate.py            # Comprehensive evaluation
│   └── nas_utils.py               # Utilities and helpers
├── config/                         # Configuration
│   └── nas_config.py              # NAS search space and parameters
├── data/                           # Datasets
│   ├── processed/                 # Original 50% dataset
│   │   ├── sdr_wifi_train.h5      # Training data (50%)
│   │   ├── sdr_wifi_val.h5        # Validation data (50%)
│   │   └── sdr_wifi_test.h5       # Test data (50%)
│   └── full_processed/            # Complete 100% dataset
│       ├── sdr_wifi_train_full.h5 # Training data (100%)
│       ├── sdr_wifi_val_full.h5   # Validation data (100%)
│       └── sdr_wifi_test_full.h5  # Test data (100%)
├── results/                        # NAS results and outputs
│   ├── nas_search_results.json    # Search results
│   └── *.png                      # Visualization plots
├── models/                         # Trained models
│   ├── nas_final_model.h5         # Best architecture (100% dataset)
│   └── nas_model_100_dataset.tflite # iPhone-ready model
├── Spectrum_Sensing_iOs_NAS_model/ # iOS Application
│   └── Spectrum_Sensing_iOs_NAS/  # Swift project
├── logs/                           # Training logs
├── requirements.txt                # Dependencies
└── README.md                       # This file
```

---

## 🔧 Configuration

### Key Parameters (`config/nas_config.py`)

```python
# Search constraints
SEARCH_CONSTRAINTS = {
    'max_parameters': 100000,      # < 100K parameters
    'target_accuracy': 0.98,       # > 98% accuracy
    'target_latency': 0.5,         # < 0.5ms latency
    'max_model_size_mb': 0.5,      # < 0.5MB
}

# Optimization weights
OPTIMIZATION_WEIGHTS = {
    'accuracy_weight': 0.7,        # 70% weight on accuracy
    'efficiency_weight': 0.2,      # 20% weight on efficiency
    'latency_weight': 0.1,         # 10% weight on latency
}

# NAS parameters
NAS_PARAMS = {
    'n_trials': 100,               # Number of trials
    'pruning': True,               # Enable pruning
    'timeout': 3600,               # 1 hour per trial
}
```

---

## 📊 Final Results

### 🎯 Achieved Performance

| Metric | Baseline CNN | NAS Achieved | Actual Improvement |
|--------|-------------|-------------|-------------------|
| **Exact Match Accuracy** | 96.6% | **98.4%** | **+1.8%** |
| **Parameters** | 184K | **13,412** | **-92.7%** |
| **Model Size** | 0.7MB | **0.05MB** | **-92.7%** |
| **iPhone Latency** | N/A | **0.12ms** | **Real-time** |
| **Average F1-Score** | 98.5% | **99.5%** | **+1.0%** |
| **Mobile Throughput** | N/A | **8,589/s** | **Production-ready** |

### 📈 Completed Process

1. **✅ Full Dataset Processing**: Processed 320K samples (100% DeepSense)
2. **✅ Architecture Generation**: 100 trials with Optuna TPE
3. **✅ Constraint Filtering**: Max 50K parameters, >98% accuracy target
4. **✅ Training**: 25 epochs with early stopping (patience=8)
5. **✅ Evaluation**: Comprehensive metrics on test set
6. **✅ Mobile Deployment**: Successfully deployed on iPhone 17 Pro Max

---

## 🏗️ Discovered Architecture

### Final NAS Architecture (13,412 parameters)

```python
# Discovered architecture layers
layers = [
    Input(shape=(128, 2)),                    # IQ signals
    Conv1D(32, kernel_size=7, activation='relu'),  # Feature extraction
    BatchNormalization(),                     # Stabilization
    Dropout(0.4),                            # Regularization
    Conv1D(32, kernel_size=9, activation='swish'), # Advanced features
    MaxPooling1D(2),                         # Downsampling
    Dropout(0.3),                            # Regularization
    GlobalAveragePooling1D(),                # Dimension reduction
    Dense(96, activation='swish'),           # Classification
    Dropout(0.5),                            # Final regularization
    Dense(4, activation='sigmoid')           # 4-channel output
]
```

### Key Architecture Insights

- **🎯 Optimal Kernel Sizes**: 7 and 9 provide perfect receptive fields for 128-sample signals
- **⚡ Global Average Pooling**: Dramatically reduces parameters vs traditional dense layers
- **🔄 Progressive Dropout**: 0.4 → 0.3 → 0.5 prevents overfitting on large dataset
- **🚀 Mixed Activations**: ReLU + Swish balance efficiency with gradient flow
- **📱 Mobile-Optimized**: 13,412 parameters enable real-time iPhone deployment

---

## 📊 Evaluation Metrics

### Global Metrics
- **Exact Match Accuracy**: All 4 channels correct simultaneously
- **Hamming Loss**: Fraction of incorrect labels
- **Subset Accuracy**: Jaccard similarity between predicted and true sets

### Per-Channel Metrics
- **Accuracy**: Correct predictions per channel
- **Precision**: True positives / (True positives + False positives)
- **Recall**: True positives / (True positives + False negatives)
- **F1-Score**: Harmonic mean of precision and recall
- **AUC**: Area under ROC curve

### Efficiency Metrics
- **Parameter Count**: Total trainable parameters
- **Model Size**: File size in MB
- **Inference Time**: Average inference time per sample

---

## 🚀 Usage Examples

### Basic NAS Search

```python
from code.nas_search import run_nas_search

# Run NAS with default parameters
study = run_nas_search(n_trials=100)

# Analyze results
best_trial = study.best_trial
print(f"Best accuracy: {best_trial.user_attrs['exact_match_accuracy']:.3f}")
print(f"Best parameters: {best_trial.user_attrs['num_parameters']:,}")
```

### Custom Configuration

```python
from config.nas_config import *

# Modify search constraints
SEARCH_CONSTRAINTS['max_parameters'] = 80000  # Stricter constraint
SEARCH_CONSTRAINTS['target_accuracy'] = 0.985  # Higher target

# Run with custom constraints
study = run_nas_search(n_trials=50)
```

### Evaluation and Visualization

```python
from code.nas_evaluate import main as evaluate_nas

# Run comprehensive evaluation
evaluate_nas()

# Results will be saved to results/ directory
```

---

## 🔧 Advanced Configuration

### Custom Search Space

```python
# Modify search space in config/nas_config.py
CONV_SEARCH_SPACE = {
    'num_conv_layers': [3, 4, 5],              # Fewer options
    'filters_per_layer': [64, 128, 192],       # Larger filters only
    'kernel_sizes': [5, 7],                    # Larger kernels only
    'activation_functions': ['relu', 'swish'], # Fewer activations
}
```

### Multi-GPU Support

```python
# For systems with multiple GPUs
import tensorflow as tf

# Configure GPU memory growth
gpus = tf.config.experimental.list_physical_devices('GPU')
if gpus:
    for gpu in gpus:
        tf.config.experimental.set_memory_growth(gpu, True)
```

---

## 📈 Monitoring and Debugging

### Optuna Dashboard

```bash
# Start web dashboard for monitoring
optuna-dashboard sqlite:///results/nas_study.db

# Access at http://localhost:8080
```

### TensorBoard Integration

```python
# TensorBoard logging during training
tensorboard_callback = keras.callbacks.TensorBoard(
    log_dir='logs/tensorboard',
    histogram_freq=1
)
```

### Progress Monitoring

```python
# Real-time progress monitoring
def progress_callback(study, trial):
    print(f"Trial {trial.number}: Score = {trial.value:.3f}")

study.optimize(objective, n_trials=100, callbacks=[progress_callback])
```

---

## 🐛 Troubleshooting

### Common Issues

#### 1. TensorFlow Installation Issues
```bash
# For macOS ARM
pip uninstall tensorflow
pip install tensorflow-macos==2.16.2

# Verify installation
python -c "import tensorflow as tf; print(tf.config.list_physical_devices())"
```

#### 2. Memory Issues
```python
# Reduce batch size in config
TRAINING_CONFIG['batch_size'] = 32  # Instead of 64

# Reduce augmentation factor
AUGMENTATION_CONFIG['augmentation_factor'] = 2  # Instead of 3
```

#### 3. Slow Search
```python
# Reduce trials for faster testing
NAS_PARAMS['n_trials'] = 20

# Enable more aggressive pruning
study = optuna.create_study(
    pruner=optuna.pruners.MedianPruner(
        n_startup_trials=3,    # Reduced from 5
        n_warmup_steps=5,      # Reduced from 10
    )
)
```

### Performance Optimization

#### 1. Faster Training
```python
# Use mixed precision training
from tensorflow.keras.mixed_precision import set_global_policy
set_global_policy('mixed_float16')

# Enable XLA compilation
tf.config.optimizer.set_jit(True)
```

#### 2. Parallel Search
```python
# Multi-process search (if system supports)
NAS_PARAMS['n_jobs'] = 4  # Use 4 parallel processes
```

---

## 📚 References and Resources

### Papers and Datasets
- **DeepSense Paper**: "Fast Wideband Spectrum Sensing Through Real-Time In-the-Loop Deep Learning"
- **IEEE INFOCOM 2021**: Original DeepSense implementation
- **DeepSense Dataset**: [deeplearningsensing.com](https://deeplearningsensing.com/)

### Frameworks and Tools
- **Optuna**: [optuna.org](https://optuna.org/) - Hyperparameter optimization
- **TensorFlow**: [tensorflow.org](https://tensorflow.org/) - Deep learning framework
- **Keras**: [keras.io](https://keras.io/) - High-level neural networks API

### Related Research
- **Neural Architecture Search**: Survey of NAS methods and applications
- **Spectrum Sensing**: Cognitive radio and dynamic spectrum access
- **CNN 1D**: One-dimensional convolutional neural networks for time series

---

## 🤝 Contributing

### Development Setup
```bash
# Install development dependencies
pip install -r requirements.txt
pip install pytest black flake8

# Run tests
pytest tests/

# Format code
black code/
flake8 code/
```

### Adding New Search Spaces
```python
# Extend search space in config/nas_config.py
ADVANCED_SEARCH_SPACE.update({
    'attention_heads': [1, 2, 4, 8],
    'transformer_layers': [1, 2, 3],
})
```

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 🙏 Acknowledgments

- **DeepSense Team**: For providing the dataset and baseline implementation
- **Optuna Community**: For the excellent hyperparameter optimization framework
- **TensorFlow Team**: For the robust deep learning framework
- **IEEE INFOCOM 2021**: For publishing the original research

---

## 🎉 Project Completion Summary

**✅ NAS SUCCESSFULLY COMPLETED!**

### 🏆 Final Achievements:
- **📊 100% Dataset**: Complete DeepSense dataset processed (320K samples)
- **🎯 Ultra-Efficient Model**: 13,412 parameters (92.7% reduction)
- **📱 iPhone Deployment**: 0.12ms latency, 8,589 predictions/sec
- **🔬 Real-World Validation**: 98.0% accuracy on actual iPhone device

### 📚 Deliverables:
- ✅ **Best Model**: `models/nas_final_model.h5`
- ✅ **iPhone App**: `Spectrum_Sensing_iOs_NAS_model/`
- ✅ **Complete Results**: `results/NAS_Complete_Results_100_Dataset.tex`
- ✅ **Documentation**: Updated README with all achievements





# Spectrum_Sensing_NAS_iOs_implemented_100-_dataset
# Updated by felixsuarez0727
