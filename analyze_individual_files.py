#!/usr/bin/env python3
"""
Analizar los archivos H5 individuales para entender la configuración
"""

import h5py
import numpy as np
import os

def analyze_individual_files():
    """
    Analizar los archivos H5 individuales
    """
    print("🔍 ANÁLISIS DE ARCHIVOS H5 INDIVIDUALES")
    print("=" * 60)
    
    individual_dir = "data/h5_individual/"
    files = [f for f in os.listdir(individual_dir) if f.endswith('.h5')]
    files.sort()
    
    print(f"📁 Archivos encontrados: {len(files)}")
    
    # Analizar patrones en los nombres
    print("\n📋 Patrones en los nombres de archivos:")
    
    # Contar archivos por configuración
    configs = {}
    for file in files:
        config = file.split('_')[0]  # Obtener la configuración (0000, 0001, etc.)
        if config not in configs:
            configs[config] = []
        configs[config].append(file)
    
    print(f"\n📊 Configuraciones encontradas:")
    for config in sorted(configs.keys()):
        print(f"  {config}: {len(configs[config])} archivos")
        for file in configs[config]:
            print(f"    - {file}")
    
    # Verificar qué archivos tienen Canal 1 ocupado
    print(f"\n🔍 ARCHIVOS CON CANAL 1 OCUPADO:")
    canal1_ocupado = []
    for config in configs.keys():
        if config[0] == '1':  # Canal 1 ocupado
            canal1_ocupado.extend(configs[config])
    
    if canal1_ocupado:
        print(f"  📊 Encontrados {len(canal1_ocupado)} archivos con Canal 1 ocupado:")
        for file in canal1_ocupado:
            print(f"    - {file}")
    else:
        print(f"  ❌ NO HAY ARCHIVOS CON CANAL 1 OCUPADO")
    
    # Verificar qué archivos tienen Canal 1 libre
    print(f"\n🔍 ARCHIVOS CON CANAL 1 LIBRE:")
    canal1_libre = []
    for config in configs.keys():
        if config[0] == '0':  # Canal 1 libre
            canal1_libre.extend(configs[config])
    
    print(f"  📊 Encontrados {len(canal1_libre)} archivos con Canal 1 libre:")
    for file in canal1_libre:
        print(f"    - {file}")
    
    # Analizar un archivo específico para ver la estructura
    print(f"\n📊 ANÁLISIS DE UN ARCHIVO ESPECÍFICO:")
    sample_file = files[0]
    sample_path = os.path.join(individual_dir, sample_file)
    
    try:
        with h5py.File(sample_path, 'r') as f:
            print(f"  Archivo: {sample_file}")
            print(f"  Estructura:")
            
            def print_structure(name, obj):
                if isinstance(obj, h5py.Dataset):
                    print(f"    📊 {name}: {obj.shape} - {obj.dtype}")
                else:
                    print(f"    📁 {name}/")
            
            f.visititems(print_structure)
            
    except Exception as e:
        print(f"  ❌ Error: {e}")
    
    return configs, canal1_ocupado, canal1_libre

def main():
    print("🚀 ANÁLISIS COMPLETO DE ARCHIVOS INDIVIDUALES")
    print("=" * 80)
    
    configs, canal1_ocupado, canal1_libre = analyze_individual_files()
    
    print("\n" + "=" * 80)
    print("🎯 CONCLUSIÓN:")
    print("=" * 80)
    
    if not canal1_ocupado:
        print("❌ CONFIRMADO: NO HAY ARCHIVOS CON CANAL 1 OCUPADO")
        print("📋 Solo se están usando archivos con Canal 1 libre (configuraciones 0xxx)")
        print("🔍 Esto explica por qué Canal 1 siempre está libre en nuestro dataset")
    else:
        print("✅ HAY ARCHIVOS CON CANAL 1 OCUPADO")
        print("🔍 Necesito revisar por qué no se están usando")
    
    print(f"\n📊 RESUMEN:")
    print(f"  Total archivos: {len(configs)} configuraciones")
    print(f"  Archivos con Canal 1 libre: {len(canal1_libre)}")
    print(f"  Archivos con Canal 1 ocupado: {len(canal1_ocupado)}")

if __name__ == "__main__":
    main()

