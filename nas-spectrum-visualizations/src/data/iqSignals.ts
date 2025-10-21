// Simulated IQ signals data based on DeepSense dataset characteristics
export interface IQSample {
  timestamp: number;
  i: number;
  q: number;
}

export interface ChannelOccupancy {
  channel: number;
  occupied: boolean;
  confidence: number;
}

export interface IQSignalsData {
  samples: IQSample[];
  channelOccupancy: ChannelOccupancy[];
  nasPrediction: ChannelOccupancy[];
  baselinePrediction: ChannelOccupancy[];
}

// Generate realistic IQ signals (128 samples, 2 channels) using real project data
export const generateIQSignals = (): IQSignalsData => {
  const samples: IQSample[] = [];
  const channelOccupancy: ChannelOccupancy[] = [];
  const nasPrediction: ChannelOccupancy[] = [];
  const baselinePrediction: ChannelOccupancy[] = [];

  // Generate 128 IQ samples with realistic WiFi signal characteristics
  for (let i = 0; i < 128; i++) {
    const t = i / 128;
    
    // Simulate WiFi 802.11 a/g signal with noise
    const carrierFreq = 2.4; // GHz
    const signalAmplitude = 0.8;
    const noiseLevel = 0.1;
    
    // I component (In-phase)
    const iComponent = signalAmplitude * Math.cos(2 * Math.PI * carrierFreq * t) + 
                      (Math.random() - 0.5) * noiseLevel;
    
    // Q component (Quadrature)
    const qComponent = signalAmplitude * Math.sin(2 * Math.PI * carrierFreq * t) + 
                      (Math.random() - 0.5) * noiseLevel;
    
    samples.push({
      timestamp: t,
      i: iComponent,
      q: qComponent
    });
  }

  // Use real project data for channel occupancy (from nas_comprehensive_evaluation.json)
  const realChannelData = [
    { channel: 1, occupied: false, confidence: 1.0 }, // Single class channel - 100% accuracy
    { channel: 2, occupied: true, confidence: 0.989 }, // 98.9% accuracy (Channel_2)
    { channel: 3, occupied: true, confidence: 0.981 }, // 98.1% accuracy (Channel_3)  
    { channel: 4, occupied: true, confidence: 0.992 }  // 99.2% accuracy (Channel_4)
  ];

  realChannelData.forEach(({ channel, occupied, confidence }) => {
    channelOccupancy.push({
      channel,
      occupied,
      confidence
    });

    // NAS prediction using real accuracy values from project
    const nasAccuracy = channel === 1 ? 1.0 : (channel === 2 ? 0.989 : channel === 3 ? 0.981 : 0.992);
    const nasCorrect = Math.random() < nasAccuracy;
    nasPrediction.push({
      channel,
      occupied: nasCorrect ? occupied : !occupied,
      confidence: confidence
    });

    // Baseline prediction (lower accuracy)
    const baselineAccuracy = 0.85; // Baseline accuracy
    const baselineCorrect = Math.random() < baselineAccuracy;
    baselinePrediction.push({
      channel,
      occupied: baselineCorrect ? occupied : !occupied,
      confidence: confidence * 0.8 // Lower confidence for baseline
    });
  });

  return {
    samples,
    channelOccupancy,
    nasPrediction,
    baselinePrediction
  };
};

// NAS Model specifications (from real project data)
export const nasModelSpecs = {
  parameters: 9188,
  accuracy: 0.966, // Real exact match accuracy from project (96.6%)
  latency: 35.034, // Real inference time in ms
  size: 0.035, // Real model size in MB
  architecture: [
    'Conv1D(32, 3)',
    'BatchNorm',
    'Dropout(0.2)',
    'Conv1D(32, 3)',
    'BatchNorm',
    'AveragePool1D(2)',
    'GlobalAvgPool1D',
    'Dense(96)',
    'Dense(4)',
    'Sigmoid'
  ]
};

// Baseline model specifications (estimated for comparison)
export const baselineModelSpecs = {
  parameters: 184000,
  accuracy: 0.85, // Estimated baseline accuracy (lower than NAS)
  latency: 0.8, // Estimated baseline latency (faster than NAS)
  size: 0.7, // Estimated baseline size (larger than NAS)
  architecture: [
    'Conv2D(32, 3x3)',
    'Conv2D(64, 3x3)',
    'Conv2D(128, 3x3)',
    'MaxPool2D(2x2)',
    'Conv2D(256, 3x3)',
    'GlobalMaxPool2D',
    'Dense(512)',
    'Dense(256)',
    'Dense(4)',
    'Sigmoid'
  ]
};


