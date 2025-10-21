import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';
import { deepSenseSetup, datasetInfo, dataProcessingSteps, nasOptimizationResults } from '../data/deepsenseConfig';
import { colors } from '../utils/chartHelpers';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const DeepSenseSetupChart: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [showOptimization, setShowOptimization] = useState(false);

  // Equipment usage data
  const equipmentData = {
    labels: ['USRP B210', 'WiFi Router', 'Antenna Array', 'GNU Radio', 'Python Pipeline'],
    datasets: [
      {
        label: 'Usage Frequency',
        data: [95, 100, 90, 85, 100],
        backgroundColor: [
          colors.primary + '80',
          colors.secondary + '80',
          colors.accent + '80',
          colors.warning + '80',
          colors.gray + '80'
        ],
        borderColor: [
          colors.primary,
          colors.secondary,
          colors.accent,
          colors.warning,
          colors.gray
        ],
        borderWidth: 2
      }
    ]
  };

  const equipmentOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: true,
        text: 'Equipment Usage in DeepSense Setup',
        font: { size: 16, weight: 'bold' as const }
      },
      legend: {
        display: false
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        title: {
          display: true,
          text: 'Usage Percentage (%)'
        }
      }
    }
  };

  // Dataset composition
  const datasetComposition = {
    labels: ['Training', 'Validation', 'Test'],
    datasets: [
      {
        data: [70, 15, 15],
        backgroundColor: [
          colors.primary + '80',
          colors.secondary + '80',
          colors.accent + '80'
        ],
        borderColor: [
          colors.primary,
          colors.secondary,
          colors.accent
        ],
        borderWidth: 2
      }
    ]
  };

  const datasetOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: true,
        text: 'Dataset Split Distribution',
        font: { size: 16, weight: 'bold' as const }
      },
      legend: {
        position: 'bottom' as const
      }
    }
  };

  // Processing time data
  const processingTimeData = {
    labels: dataProcessingSteps.map(step => step.title),
    datasets: [
      {
        label: 'Processing Time (ms)',
        data: [1, 1, 2, 0.5],
        backgroundColor: colors.primary + '80',
        borderColor: colors.primary,
        borderWidth: 2
      }
    ]
  };

  const processingTimeOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: {
        display: true,
        text: 'Data Processing Pipeline Timing',
        font: { size: 16, weight: 'bold' as const }
      },
      legend: {
        display: false
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Time (ms)'
        }
      }
    }
  };

  return (
    <div className="space-y-8">
      {/* Experimental Setup Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card"
      >
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
          DeepSense Experimental Configuration
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              System Parameters
            </h3>
            <div className="space-y-3">
              {Object.entries(deepSenseSetup.parameters).map(([key, value]) => (
                <div key={key} className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-400">{key}:</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{value}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Dataset Information
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">Format:</span>
                <span className="font-semibold text-gray-900 dark:text-white">{datasetInfo.format}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">Size:</span>
                <span className="font-semibold text-gray-900 dark:text-white">{datasetInfo.size}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">Samples:</span>
                <span className="font-semibold text-gray-900 dark:text-white">{datasetInfo.samples}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-400">Channels:</span>
                <span className="font-semibold text-gray-900 dark:text-white">{datasetInfo.channels}</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Equipment Usage Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="chart-container"
        id="equipment-usage-chart"
      >
        <div className="h-64">
          <Bar data={equipmentData} options={equipmentOptions} />
        </div>
      </motion.div>

      {/* Dataset Composition */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        <div className="chart-container" id="dataset-composition-chart">
          <div className="h-64">
            <Doughnut data={datasetComposition} options={datasetOptions} />
          </div>
        </div>

        <div className="chart-container" id="processing-time-chart">
          <div className="h-64">
            <Bar data={processingTimeData} options={processingTimeOptions} />
          </div>
        </div>
      </motion.div>

      {/* Data Processing Pipeline */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card"
      >
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
          Data Processing Pipeline
        </h3>
        
        <div className="space-y-4">
          {dataProcessingSteps.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index }}
              className={`p-4 rounded-lg border-2 transition-all duration-300 cursor-pointer ${
                activeStep === step.step
                  ? 'border-primary bg-primary/10'
                  : 'border-gray-200 dark:border-gray-700 hover:border-primary/50'
              }`}
              onClick={() => setActiveStep(activeStep === step.step ? null : step.step)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-bold">
                    {step.step}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {step.title}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {step.description}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-primary">
                    {step.duration}
                  </div>
                  <div className="text-xs text-gray-500">
                    {step.output}
                  </div>
                </div>
              </div>
              
              {activeStep === step.step && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700"
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="font-semibold text-gray-900 dark:text-white">Duration:</span>
                      <p className="text-gray-600 dark:text-gray-400">{step.duration}</p>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-900 dark:text-white">Output:</span>
                      <p className="text-gray-600 dark:text-gray-400">{step.output}</p>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-900 dark:text-white">Step:</span>
                      <p className="text-gray-600 dark:text-gray-400">{step.step}/4</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* NAS Optimization Results */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="card"
      >
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
            NAS Optimization Results
          </h3>
          <button
            onClick={() => setShowOptimization(!showOptimization)}
            className="btn-primary"
          >
            {showOptimization ? 'Hide' : 'Show'} Details
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="text-center p-4 bg-primary/10 rounded-lg">
            <div className="text-2xl font-bold text-primary">{nasOptimizationResults.searchTime}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Search Time</div>
          </div>
          <div className="text-center p-4 bg-secondary/10 rounded-lg">
            <div className="text-2xl font-bold text-secondary">{nasOptimizationResults.trials}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Trials</div>
          </div>
          <div className="text-center p-4 bg-accent/10 rounded-lg">
            <div className="text-2xl font-bold text-accent">{nasOptimizationResults.bestArchitecture}</div>
            <div className="text-sm text-gray-600 dark:text-gray-400">Best Architecture</div>
          </div>
        </div>

        {showOptimization && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="space-y-4"
          >
            <h4 className="font-semibold text-gray-900 dark:text-white">Improvements Achieved:</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(nasOptimizationResults.improvements).map(([key, value]) => (
                <div key={key} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <span className="text-gray-600 dark:text-gray-400 capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}:
                  </span>
                  <span className="font-semibold text-green-600">{value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </motion.div>

      {/* Equipment List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="card"
      >
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
          Experimental Equipment
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {deepSenseSetup.equipment.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 * index }}
              className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-primary rounded-full"></div>
                <span className="text-gray-900 dark:text-white font-medium">{item}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default DeepSenseSetupChart;




