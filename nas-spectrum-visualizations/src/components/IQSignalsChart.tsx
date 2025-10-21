import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { generateIQSignals, nasModelSpecs, baselineModelSpecs } from '../data/iqSignals';
import { 
  generateSmoothCurve, 
  calculateOccupancyStats, 
  generateChannelData,
  calculateComparisonMetrics,
  generatePerformanceData,
  formatNumber,
  colors
} from '../utils/chartHelpers';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const IQSignalsChart: React.FC = () => {
  const [data, setData] = useState(generateIQSignals());
  const [selectedChannel, setSelectedChannel] = useState<number | null>(null);
  const [showComparison, setShowComparison] = useState(false);
  const chartRef = useRef<ChartJS<'line'>>(null);

  // Generate new data on component mount
  useEffect(() => {
    setData(generateIQSignals());
  }, []);

  const occupancyStats = calculateOccupancyStats(data.channelOccupancy);
  const channelData = generateChannelData(data.channelOccupancy);
  const comparisonMetrics = calculateComparisonMetrics(
    data.nasPrediction,
    data.baselinePrediction,
    data.channelOccupancy
  );
  const performanceData = generatePerformanceData();

  // IQ Signals Chart Configuration
  const iqChartData = {
    labels: data.samples.map((_, index) => index),
    datasets: [
      {
        label: 'I Component',
        data: data.samples.map(sample => sample.i),
        borderColor: colors.primary,
        backgroundColor: `${colors.primary}20`,
        borderWidth: 2,
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 4
      },
      {
        label: 'Q Component',
        data: data.samples.map(sample => sample.q),
        borderColor: colors.secondary,
        backgroundColor: `${colors.secondary}20`,
        borderWidth: 2,
        fill: true,
        tension: 0.4,
        pointRadius: 0,
        pointHoverRadius: 4
      }
    ]
  };

  const iqChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: true,
        text: 'WiFi 802.11 a/g IQ Signals (128 samples)',
        font: { size: 16, weight: 'bold' as const }
      },
      legend: {
        display: true,
        position: 'top' as const
      },
      tooltip: {
        mode: 'index' as const,
        intersect: false,
        callbacks: {
          label: (context: any) => {
            const sample = data.samples[context.dataIndex];
            return `${context.dataset.label}: ${context.parsed.y.toFixed(3)} (t=${sample.timestamp.toFixed(3)}s)`;
          }
        }
      }
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Sample Index'
        },
        grid: {
          color: 'rgba(0,0,0,0.1)'
        }
      },
      y: {
        title: {
          display: true,
          text: 'Amplitude'
        },
        grid: {
          color: 'rgba(0,0,0,0.1)'
        }
      }
    },
    interaction: {
      mode: 'nearest' as const,
      axis: 'x' as const,
      intersect: false
    }
  };

  // Channel Occupancy Chart Configuration
  const channelChartData = {
    labels: channelData.map(ch => ch.channel),
    datasets: [
      {
        label: 'Channel Occupancy',
        data: channelData.map(ch => ch.occupied ? 1 : 0),
        backgroundColor: channelData.map(ch => ch.color + '80'),
        borderColor: channelData.map(ch => ch.color),
        borderWidth: 2,
        borderRadius: 8
      }
    ]
  };

  const channelChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: true,
        text: 'Spectral Channel Occupancy Detection',
        font: { size: 16, weight: 'bold' as const }
      },
      legend: {
        display: false
      },
      tooltip: {
        callbacks: {
          label: (context: any) => {
            const channel = channelData[context.dataIndex];
            return `${channel.channel}: ${channel.occupied ? 'Occupied' : 'Free'} (${(channel.confidence * 100).toFixed(1)}% confidence)`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 1,
        ticks: {
          stepSize: 1,
          callback: (value: any) => value === 1 ? 'Occupied' : 'Free'
        }
      }
    }
  };

  // Performance Comparison Chart
  const performanceChartData = {
    labels: ['Parameters', 'Accuracy (%)', 'Latency (ms)', 'Size (MB)'],
    datasets: [
      {
        label: 'NAS Optimized',
        data: [
          performanceData.nas.parameters / 1000, // Scale for visualization
          performanceData.nas.accuracy,
          performanceData.nas.latency * 100, // Scale for visualization
          performanceData.nas.size * 100 // Scale for visualization
        ],
        backgroundColor: colors.primary + '80',
        borderColor: colors.primary,
        borderWidth: 2
      },
      {
        label: 'Baseline',
        data: [
          performanceData.baseline.parameters / 1000,
          performanceData.baseline.accuracy,
          performanceData.baseline.latency * 100,
          performanceData.baseline.size * 100
        ],
        backgroundColor: colors.gray + '80',
        borderColor: colors.gray,
        borderWidth: 2
      }
    ]
  };

  const performanceChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: true,
        text: 'NAS vs Baseline Performance Comparison',
        font: { size: 16, weight: 'bold' as const }
      },
      legend: {
        display: true,
        position: 'top' as const
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Normalized Values'
        }
      }
    }
  };

  return (
    <div className="space-y-8">
      {/* Statistics Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-4"
      >
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Occupancy Rate
          </h3>
          <p className="text-3xl font-bold text-primary">
            {occupancyStats.occupancyRate.toFixed(1)}%
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {occupancyStats.occupied}/{occupancyStats.total} channels
          </p>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Avg Confidence
          </h3>
          <p className="text-3xl font-bold text-secondary">
            {occupancyStats.avgConfidence.toFixed(1)}%
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Detection confidence
          </p>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            NAS Accuracy
          </h3>
          <p className="text-3xl font-bold text-accent">
            {comparisonMetrics.nasAccuracy.toFixed(1)}%
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            +{comparisonMetrics.improvement.toFixed(1)}% vs baseline
          </p>
        </div>

        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Model Size
          </h3>
          <p className="text-3xl font-bold text-warning">
            {nasModelSpecs.size} MB
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {formatNumber(nasModelSpecs.parameters)} parameters
          </p>
        </div>
      </motion.div>

      {/* IQ Signals Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="chart-container"
        id="iq-signals-chart"
      >
        <div className="h-96">
          <Line ref={chartRef} data={iqChartData} options={iqChartOptions} />
        </div>
      </motion.div>

      {/* Channel Occupancy Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="chart-container"
        id="channel-occupancy-chart"
      >
        <div className="h-64">
          <Line data={channelChartData} options={channelChartOptions} />
        </div>
      </motion.div>

      {/* Performance Comparison Toggle */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex justify-center"
      >
        <button
          onClick={() => setShowComparison(!showComparison)}
          className="btn-primary"
        >
          {showComparison ? 'Hide' : 'Show'} Performance Comparison
        </button>
      </motion.div>

      {/* Performance Comparison Chart */}
      {showComparison && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="chart-container"
          id="performance-comparison-chart"
        >
          <div className="h-64">
            <Line data={performanceChartData} options={performanceChartOptions} />
          </div>
        </motion.div>
      )}

      {/* Model Architecture Information */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        <div className="card">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            NAS Optimized Architecture
          </h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Parameters:</span>
              <span className="font-semibold">{formatNumber(nasModelSpecs.parameters)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Accuracy:</span>
              <span className="font-semibold text-green-600">{nasModelSpecs.accuracy * 100}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Latency:</span>
              <span className="font-semibold text-blue-600">{nasModelSpecs.latency}ms</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Size:</span>
              <span className="font-semibold text-purple-600">{nasModelSpecs.size}MB</span>
            </div>
          </div>
          <div className="mt-4">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Architecture:</h4>
            <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
              {nasModelSpecs.architecture.map((layer, index) => (
                <div key={index} className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-2"></span>
                  {layer}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Baseline Architecture
          </h3>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Parameters:</span>
              <span className="font-semibold">{formatNumber(baselineModelSpecs.parameters)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Accuracy:</span>
              <span className="font-semibold text-green-600">{baselineModelSpecs.accuracy * 100}%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Latency:</span>
              <span className="font-semibold text-blue-600">{baselineModelSpecs.latency}ms</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Size:</span>
              <span className="font-semibold text-purple-600">{baselineModelSpecs.size}MB</span>
            </div>
          </div>
          <div className="mt-4">
            <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Architecture:</h4>
            <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
              {baselineModelSpecs.architecture.map((layer, index) => (
                <div key={index} className="flex items-center">
                  <span className="w-2 h-2 bg-gray-400 rounded-full mr-2"></span>
                  {layer}
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default IQSignalsChart;




