// DeepSense experimental configuration data
export interface ExperimentalSetup {
  name: string;
  description: string;
  parameters: Record<string, string | number>;
  equipment: string[];
  process: string[];
}

export interface DatasetInfo {
  name: string;
  format: string;
  size: string;
  samples: number;
  channels: number;
  frequency: string;
  duration: string;
}

export const deepSenseSetup: ExperimentalSetup = {
  name: "DeepSense WiFi Spectrum Sensing",
  description: "Real-time spectrum sensing using Software Defined Radio (SDR) for WiFi 802.11 a/g signal detection",
  parameters: {
    "Carrier Frequency": "2.4 GHz",
    "Bandwidth": "20 MHz",
    "Sampling Rate": "20 MS/s",
    "Signal Duration": "6.4 μs",
    "Samples per Signal": "128",
    "Channels": "2 (I, Q)",
    "Signal Types": "802.11 a/g",
    "Environment": "Indoor/Outdoor"
  },
  equipment: [
    "USRP B210 SDR",
    "Ubiquiti WiFi Router",
    "Antenna Array (2x2)",
    "GNU Radio Framework",
    "Python Processing Pipeline"
  ],
  process: [
    "Signal Capture",
    "IQ Demodulation", 
    "Preprocessing",
    "Feature Extraction",
    "Label Generation",
    "Dataset Creation"
  ]
};

export const datasetInfo: DatasetInfo = {
  name: "DeepSense WiFi Dataset",
  format: "HDF5",
  size: "2.3 GB",
  samples: 128,
  channels: 2,
  frequency: "2.4 GHz",
  duration: "6.4 μs"
};

export const dataProcessingSteps = [
  {
    step: 1,
    title: "Signal Capture",
    description: "Real-time IQ signal acquisition using USRP B210 SDR",
    duration: "Continuous",
    output: "Raw IQ samples (128 x 2)"
  },
  {
    step: 2,
    title: "Preprocessing",
    description: "Normalization, filtering, and noise reduction",
    duration: "~1ms",
    output: "Clean IQ signals"
  },
  {
    step: 3,
    title: "Feature Extraction",
    description: "Spectral analysis and channel occupancy detection",
    duration: "~2ms", 
    output: "Channel occupancy labels (4 channels)"
  },
  {
    step: 4,
    title: "Dataset Creation",
    description: "Structured data storage in HDF5 format",
    duration: "~0.5ms",
    output: "Train/Val/Test splits"
  }
];

export const nasOptimizationResults = {
  searchTime: "4.2 hours",
  trials: 150,
  bestArchitecture: "Conv1D-based",
  improvements: {
    parameters: "95% reduction",
    latency: "66% improvement", 
    accuracy: "13.6% improvement",
    size: "94% reduction"
  }
};




