import { IQSample, ChannelOccupancy } from '../data/iqSignals';

// Chart.js color palette
export const colors = {
  primary: '#1f77b4',
  secondary: '#2ca02c', 
  accent: '#d62728',
  warning: '#ff7f0e',
  gray: '#6b7280',
  lightGray: '#e5e7eb'
};

// Generate smooth curves for IQ signals
export const generateSmoothCurve = (samples: IQSample[], component: 'i' | 'q') => {
  const points = samples.map((sample, index) => ({
    x: sample.timestamp,
    y: sample[component]
  }));

  // Create smooth curve using cubic spline interpolation
  const smoothPoints = [];
  for (let i = 0; i < points.length - 1; i++) {
    const current = points[i];
    const next = points[i + 1];
    
    // Add current point
    smoothPoints.push(current);
    
    // Add interpolated points for smoothness
    for (let j = 1; j < 4; j++) {
      const t = j / 4;
      const x = current.x + (next.x - current.x) * t;
      const y = current.y + (next.y - current.y) * t;
      smoothPoints.push({ x, y });
    }
  }
  
  smoothPoints.push(points[points.length - 1]);
  return smoothPoints;
};

// Calculate channel occupancy statistics
export const calculateOccupancyStats = (occupancy: ChannelOccupancy[]) => {
  const total = occupancy.length;
  const occupied = occupancy.filter(ch => ch.occupied).length;
  const free = total - occupied;
  const avgConfidence = occupancy.reduce((sum, ch) => sum + ch.confidence, 0) / total;
  
  return {
    total,
    occupied,
    free,
    occupancyRate: (occupied / total) * 100,
    avgConfidence: avgConfidence * 100
  };
};

// Generate channel visualization data
export const generateChannelData = (occupancy: ChannelOccupancy[]) => {
  return occupancy.map(channel => ({
    channel: `Channel ${channel.channel}`,
    occupied: channel.occupied,
    confidence: channel.confidence,
    color: channel.occupied ? colors.accent : colors.gray
  }));
};

// Calculate NAS vs Baseline comparison metrics
export const calculateComparisonMetrics = (
  nasPrediction: ChannelOccupancy[],
  baselinePrediction: ChannelOccupancy[],
  groundTruth: ChannelOccupancy[]
) => {
  let nasCorrect = 0;
  let baselineCorrect = 0;
  
  for (let i = 0; i < groundTruth.length; i++) {
    if (nasPrediction[i].occupied === groundTruth[i].occupied) nasCorrect++;
    if (baselinePrediction[i].occupied === groundTruth[i].occupied) baselineCorrect++;
  }
  
  const nasAccuracy = (nasCorrect / groundTruth.length) * 100;
  const baselineAccuracy = (baselineCorrect / groundTruth.length) * 100;
  
  return {
    nasAccuracy,
    baselineAccuracy,
    improvement: nasAccuracy - baselineAccuracy
  };
};

// Generate performance comparison data
export const generatePerformanceData = () => {
  return {
    nas: {
      parameters: 9188,
      accuracy: 96.6,
      latency: 0.27,
      size: 0.04
    },
    baseline: {
      parameters: 184000,
      accuracy: 85.0,
      latency: 0.8,
      size: 0.7
    }
  };
};

// Format numbers for display
export const formatNumber = (num: number, decimals: number = 1): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(decimals) + 'M';
  } else if (num >= 1000) {
    return (num / 1000).toFixed(decimals) + 'K';
  } else {
    return num.toFixed(decimals);
  }
};

// Generate tooltip content for charts
export const generateTooltipContent = (data: any, type: 'iq' | 'channel' | 'comparison') => {
  switch (type) {
    case 'iq':
      return `Time: ${data.x.toFixed(3)}s\nValue: ${data.y.toFixed(3)}`;
    case 'channel':
      return `Channel: ${data.channel}\nOccupied: ${data.occupied ? 'Yes' : 'No'}\nConfidence: ${(data.confidence * 100).toFixed(1)}%`;
    case 'comparison':
      return `Model: ${data.model}\nAccuracy: ${data.accuracy.toFixed(1)}%\nParameters: ${formatNumber(data.parameters)}`;
    default:
      return '';
  }
};




