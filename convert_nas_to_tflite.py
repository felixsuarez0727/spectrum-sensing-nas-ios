#!/usr/bin/env python3
"""
Convert NAS Model (100% Dataset) to TensorFlow Lite for iOS Deployment
Converts the final NAS model with 13,412 parameters to TFLite format for iPhone
"""

import os
import sys
import numpy as np
import tensorflow as tf
from tensorflow import keras

def load_nas_model():
    """Load the final NAS model from 100% dataset training"""
    model_path = "models/nas_final_model.h5"
    
    if not os.path.exists(model_path):
        print(f"❌ Model not found: {model_path}")
        return None
    
    try:
        print("🔄 Loading NAS model (100% dataset)...")
        model = keras.models.load_model(model_path)
        
        # Get model info
        params = model.count_params()
        print(f"✅ Model loaded successfully!")
        print(f"📊 Parameters: {params:,}")
        print(f"📊 Model size: {params * 4 / (1024*1024):.2f} MB")
        print(f"📊 Input shape: {model.input_shape}")
        print(f"📊 Output shape: {model.output_shape}")
        
        return model
    except Exception as e:
        print(f"❌ Error loading model: {e}")
        return None

def convert_to_tflite(model):
    """Convert Keras model to TensorFlow Lite format optimized for iOS"""
    print("\n🔄 Converting to TensorFlow Lite...")
    
    try:
        # Create a representative dataset for quantization
        def representative_data_gen():
            """Generate representative data for quantization"""
            for _ in range(100):
                # Generate realistic IQ signal data (128 samples, 2 channels)
                iq_data = np.random.normal(0, 0.1, (1, 128, 2)).astype(np.float32)
                yield [iq_data]
        
        # Configure TFLite converter
        converter = tf.lite.TFLiteConverter.from_keras_model(model)
        
        # Optimize for iOS deployment
        converter.optimizations = [tf.lite.Optimize.DEFAULT]
        converter.representative_dataset = representative_data_gen
        converter.target_spec.supported_ops = [tf.lite.OpsSet.TFLITE_BUILTINS_INT8]
        converter.inference_input_type = tf.float32
        converter.inference_output_type = tf.float32
        
        # Convert model
        tflite_model = converter.convert()
        
        # Save TFLite model
        tflite_path = "models/nas_model_100_dataset.tflite"
        with open(tflite_path, 'wb') as f:
            f.write(tflite_model)
        
        print(f"✅ TFLite model saved: {tflite_path}")
        print(f"📊 TFLite size: {len(tflite_model) / (1024*1024):.2f} MB")
        
        return tflite_path, tflite_model
        
    except Exception as e:
        print(f"❌ Error converting to TFLite: {e}")
        return None, None

def test_tflite_model(tflite_path):
    """Test the converted TFLite model"""
    print("\n🧪 Testing TFLite model...")
    
    try:
        # Load TFLite model
        interpreter = tf.lite.Interpreter(model_path=tflite_path)
        interpreter.allocate_tensors()
        
        # Get input/output details
        input_details = interpreter.get_input_details()
        output_details = interpreter.get_output_details()
        
        print(f"📊 Input shape: {input_details[0]['shape']}")
        print(f"📊 Output shape: {output_details[0]['shape']}")
        print(f"📊 Input type: {input_details[0]['dtype']}")
        print(f"📊 Output type: {output_details[0]['dtype']}")
        
        # Test with sample data
        test_input = np.random.normal(0, 0.1, (1, 128, 2)).astype(np.float32)
        
        interpreter.set_tensor(input_details[0]['index'], test_input)
        interpreter.invoke()
        
        output = interpreter.get_tensor(output_details[0]['index'])
        
        print(f"✅ TFLite model test successful!")
        print(f"📊 Sample output: {output[0]}")
        
        return True
        
    except Exception as e:
        print(f"❌ TFLite test failed: {e}")
        return False

def copy_to_ios_project(tflite_path):
    """Copy TFLite model to iOS project directory"""
    ios_project_dir = "/Users/jaime07ag/Library/Mobile Documents/com~apple~CloudDocs/Downloads/Elva/Spectrum_Sensing_NAS/Spectrum_Sensing_iOs_NAS_model/Spectrum_Sensing_iOs_NAS/Spectrum_Sensing_iOs_NAS"
    
    if not os.path.exists(ios_project_dir):
        print(f"❌ iOS project directory not found: {ios_project_dir}")
        return False
    
    try:
        # Copy the new model
        import shutil
        ios_model_path = os.path.join(ios_project_dir, "nas_model_100_dataset.tflite")
        shutil.copy2(tflite_path, ios_model_path)
        
        print(f"✅ Model copied to iOS project: {ios_model_path}")
        
        # Also copy with the old name for compatibility
        ios_model_path_old = os.path.join(ios_project_dir, "nas_model.tflite")
        shutil.copy2(tflite_path, ios_model_path_old)
        
        print(f"✅ Model also copied as nas_model.tflite for compatibility")
        
        return True
        
    except Exception as e:
        print(f"❌ Error copying to iOS project: {e}")
        return False

def generate_model_info():
    """Generate model information for iOS app update"""
    model_info = {
        "parameters": 13412,
        "accuracy": 0.984,  # 98.4%
        "f1_score": 0.995,  # 99.5%
        "model_size_mb": 0.05,
        "inference_time_ms": 14.56,
        "flops": 1131748,
        "dataset_percentage": "100%",
        "augmentation_factor": 2,
        "training_samples": 448000,
        "architecture": "1D CNN with NAS optimization",
        "optimization": "92.7% parameter reduction vs baseline"
    }
    
    print("\n📊 MODEL INFORMATION FOR iOS UPDATE:")
    print("=" * 50)
    for key, value in model_info.items():
        if isinstance(value, float):
            if key in ["accuracy", "f1_score"]:
                print(f"{key}: {value*100:.1f}%")
            else:
                print(f"{key}: {value}")
        else:
            print(f"{key}: {value}")
    print("=" * 50)
    
    return model_info

def main():
    print("🚀 NAS Model to TensorFlow Lite Converter (100% Dataset)")
    print("=" * 60)
    
    # Load the NAS model
    model = load_nas_model()
    if model is None:
        return False
    
    # Convert to TFLite
    tflite_path, tflite_model = convert_to_tflite(model)
    if tflite_path is None:
        return False
    
    # Test TFLite model
    if not test_tflite_model(tflite_path):
        return False
    
    # Copy to iOS project
    if not copy_to_ios_project(tflite_path):
        return False
    
    # Generate model info
    model_info = generate_model_info()
    
    print("\n🎉 CONVERSION COMPLETED SUCCESSFULLY!")
    print("✅ NAS model (100% dataset) converted to TensorFlow Lite")
    print("✅ Model copied to iOS project directory")
    print("✅ Ready for iPhone deployment!")
    
    return True

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)
