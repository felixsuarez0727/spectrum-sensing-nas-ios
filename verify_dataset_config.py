#!/usr/bin/env python3
"""
Verificar la configuración exacta del dataset DeepSense
"""

import h5py
import numpy as np
import os

def analyze_dataset_structure():
    """
    Analizar la estructura completa del dataset
    """
    print("🔍 ANÁLISIS COMPLETO DEL DATASET")
    print("=" * 50)
    
    # Verificar archivos disponibles
    data_dir = "data/processed/"
    files = [f for f in os.listdir(data_dir) if f.endswith('.h5')]
    
    print(f"📁 Archivos encontrados: {files}")
    
    for file in files:
        file_path = os.path.join(data_dir, file)
        print(f"\n📊 Analizando: {file}")
        print("-" * 30)
        
        try:
            with h5py.File(file_path, 'r') as f:
                # Mostrar estructura completa
                print("Estructura del archivo:")
                def print_structure(name, obj):
                    if isinstance(obj, h5py.Dataset):
                        print(f"  📊 {name}: {obj.shape} - {obj.dtype}")
                    else:
                        print(f"  📁 {name}/")
                
                f.visititems(print_structure)
                
                # Analizar etiquetas si existen
                if 'test' in f:
                    labels = f['test/y'][:]
                    print(f"\n📊 Etiquetas test: {labels.shape}")
                    analyze_labels(labels, "test")
                elif 'train' in f:
                    labels = f['train/y'][:]
                    print(f"\n📊 Etiquetas train: {labels.shape}")
                    analyze_labels(labels, "train")
                elif 'val' in f:
                    labels = f['val/y'][:]
                    print(f"\n📊 Etiquetas val: {labels.shape}")
                    analyze_labels(labels, "val")
                    
        except Exception as e:
            print(f"❌ Error: {e}")

def analyze_labels(labels, dataset_name):
    """
    Analizar las etiquetas en detalle
    """
    print(f"\n🔍 Análisis detallado de etiquetas ({dataset_name}):")
    
    # Contar combinaciones únicas
    unique_combinations = np.unique(labels, axis=0)
    print(f"📊 Combinaciones únicas de ocupación: {len(unique_combinations)}")
    
    # Mostrar algunas combinaciones
    print("📋 Primeras 10 combinaciones:")
    for i, combo in enumerate(unique_combinations[:10]):
        channel_status = []
        for j, status in enumerate(combo):
            channel_status.append(f"C{j+1}:{'Ocupado' if status else 'Libre'}")
        print(f"  {i+1:2d}. {' | '.join(channel_status)}")
    
    # Analizar cada canal individualmente
    print(f"\n📡 Análisis por canal:")
    for channel in range(4):
        channel_data = labels[:, channel]
        class_0_count = np.sum(channel_data == 0)
        class_1_count = np.sum(channel_data == 1)
        total = len(channel_data)
        
        print(f"  Canal {channel+1}:")
        print(f"    Libre: {class_0_count} ({class_0_count/total*100:.1f}%)")
        print(f"    Ocupado: {class_1_count} ({class_1_count/total*100:.1f}%)")
        
        if class_0_count == 0:
            print(f"    ⚠️ PROBLEMA: Solo ocupado")
        elif class_1_count == 0:
            print(f"    ⚠️ PROBLEMA: Solo libre")
        else:
            print(f"    ✅ OK: Ambas clases")

def check_original_dataset_info():
    """
    Verificar información sobre el dataset original
    """
    print("\n🔍 INFORMACIÓN DEL DATASET ORIGINAL")
    print("=" * 50)
    
    print("📋 Según la documentación del DeepSense:")
    print("- 4 USRPs como transmisores WiFi (uno por canal)")
    print("- 1 USRP como receptor")
    print("- 4 canales de 5 MHz cada uno")
    print("- 32 archivos .bin (16 por día)")
    print("- Cada archivo representa una combinación de ocupación")
    
    print("\n📊 Configuraciones posibles:")
    print("- 0000: Todos los canales libres")
    print("- 1111: Todos los canales ocupados") 
    print("- 1101: Canales 1,2,4 ocupados, 3 libre")
    print("- etc...")
    
    print("\n🤔 Pregunta clave:")
    print("¿Por qué el Canal 1 siempre está libre en nuestro subconjunto?")
    print("¿Es por la selección de archivos específicos?")
    print("¿O es una característica del dataset completo?")

def main():
    print("🚀 VERIFICACIÓN COMPLETA DEL DATASET")
    print("=" * 60)
    
    analyze_dataset_structure()
    check_original_dataset_info()
    
    print("\n" + "=" * 60)
    print("🎯 CONCLUSIÓN:")
    print("Necesito revisar qué archivos específicos estamos usando")
    print("y por qué el Canal 1 siempre está libre")

if __name__ == "__main__":
    main()

