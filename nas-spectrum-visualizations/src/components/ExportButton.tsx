import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  exportAsPNG, 
  exportAsSVG, 
  exportAsPDF, 
  exportMultipleAsPDF,
  exportAsJSON,
  exportAsCSV
} from '../utils/exportUtils';
import { generateIQSignals } from '../data/iqSignals';
import { deepSenseSetup, datasetInfo } from '../data/deepsenseConfig';

const ExportButton: React.FC = () => {
  const [isExporting, setIsExporting] = useState(false);
  const [exportFormat, setExportFormat] = useState<'png' | 'svg' | 'pdf' | 'json' | 'csv'>('png');
  const [showOptions, setShowOptions] = useState(false);

  const handleExport = async () => {
    setIsExporting(true);
    
    try {
      const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
      
      switch (exportFormat) {
        case 'png':
          await exportAsPNG('iq-signals-chart', `nas-iq-signals-${timestamp}`);
          break;
        case 'svg':
          exportAsSVG('iq-signals-chart', `nas-iq-signals-${timestamp}`);
          break;
        case 'pdf':
          await exportAsPDF('iq-signals-chart', `nas-iq-signals-${timestamp}`);
          break;
        case 'json':
          const iqData = generateIQSignals();
          const exportData = {
            timestamp: new Date().toISOString(),
            iqSignals: iqData,
            deepSenseSetup,
            datasetInfo,
            nasModel: {
              parameters: 9188,
              accuracy: 0.966,
              latency: 0.27,
              size: 0.04
            }
          };
          exportAsJSON(exportData, `nas-spectrum-data-${timestamp}`);
          break;
        case 'csv':
          const csvData = generateIQSignals().samples.map((sample, index) => ({
            index,
            timestamp: sample.timestamp,
            i_component: sample.i,
            q_component: sample.q
          }));
          exportAsCSV(csvData, `nas-iq-samples-${timestamp}`);
          break;
        default:
          throw new Error('Unsupported export format');
      }
    } catch (error) {
      console.error('Export failed:', error);
      alert('Export failed. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportAll = async () => {
    setIsExporting(true);
    
    try {
      const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
      const chartIds = [
        'iq-signals-chart',
        'channel-occupancy-chart',
        'performance-comparison-chart',
        'equipment-usage-chart',
        'dataset-composition-chart',
        'processing-time-chart'
      ];
      
      await exportMultipleAsPDF(chartIds, `nas-spectrum-complete-report-${timestamp}`);
    } catch (error) {
      console.error('Export all failed:', error);
      alert('Export all failed. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const formatOptions = [
    { value: 'png', label: 'PNG Image', description: 'High-quality raster image' },
    { value: 'svg', label: 'SVG Vector', description: 'Scalable vector graphics' },
    { value: 'pdf', label: 'PDF Document', description: 'Portable document format' },
    { value: 'json', label: 'JSON Data', description: 'Structured data export' },
    { value: 'csv', label: 'CSV Data', description: 'Comma-separated values' }
  ];

  return (
    <div className="card">
      <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0 sm:space-x-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
            Export Visualizations
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Download charts and data in various formats
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-2">
          {/* Format Selection */}
          <div className="relative">
            <button
              onClick={() => setShowOptions(!showOptions)}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              <span className="text-sm font-medium">
                {formatOptions.find(opt => opt.value === exportFormat)?.label}
              </span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {showOptions && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-full mt-2 w-64 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-10"
              >
                <div className="p-2">
                  {formatOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => {
                        setExportFormat(option.value as any);
                        setShowOptions(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors ${
                        exportFormat === option.value
                          ? 'bg-primary text-white'
                          : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                    >
                      <div className="font-medium">{option.label}</div>
                      <div className="text-xs opacity-75">{option.description}</div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Export Buttons */}
          <div className="flex space-x-2">
            <button
              onClick={handleExport}
              disabled={isExporting}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              {isExporting ? (
                <>
                  <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Exporting...</span>
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <span>Export Current</span>
                </>
              )}
            </button>

            <button
              onClick={handleExportAll}
              disabled={isExporting}
              className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span>Export All</span>
            </button>
          </div>
        </div>
      </div>

      {/* Export Information */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-primary rounded-full"></div>
            <span className="text-gray-600 dark:text-gray-400">
              <strong>PNG/SVG:</strong> High-quality images
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-secondary rounded-full"></div>
            <span className="text-gray-600 dark:text-gray-400">
              <strong>PDF:</strong> Complete reports
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-accent rounded-full"></div>
            <span className="text-gray-600 dark:text-gray-400">
              <strong>Data:</strong> JSON/CSV formats
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ExportButton;




