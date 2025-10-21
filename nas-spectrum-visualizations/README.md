# NAS Spectrum Sensing Visualizations

Interactive React application for visualizing Neural Architecture Search (NAS) results in WiFi spectrum sensing using the DeepSense dataset.

## 🎯 Overview

This application provides comprehensive visualizations for:

- **IQ Signals Analysis**: Real-time WiFi 802.11 a/g signal visualization with channel occupancy detection
- **DeepSense Dataset Process**: Complete experimental setup and data processing pipeline
- **NAS Optimization Results**: Performance comparison between optimized and baseline models
- **Interactive Charts**: Zoom, pan, and export functionality for all visualizations

## 🚀 Features

### 📊 Interactive Visualizations
- **IQ Signals Chart**: 128-sample WiFi signals with I/Q components
- **Channel Occupancy**: 4-channel spectral occupancy detection
- **Performance Comparison**: NAS vs Baseline model metrics
- **Equipment Usage**: DeepSense experimental setup
- **Processing Pipeline**: Data flow and timing analysis

### 🎨 Modern UI/UX
- **Dark/Light Mode**: Toggle between themes
- **Responsive Design**: Mobile-first approach
- **Smooth Animations**: Framer Motion transitions
- **Interactive Elements**: Hover effects and tooltips

### 📤 Export Functionality
- **PNG/SVG**: High-quality image export
- **PDF**: Complete report generation
- **JSON/CSV**: Data export for analysis
- **Batch Export**: Export all visualizations at once

## 🛠️ Installation

### Prerequisites
- Node.js 16+ 
- npm or yarn package manager

### Setup Instructions

1. **Clone or navigate to the project directory:**
   ```bash
   cd nas-spectrum-visualizations
   ```

2. **Install dependencies:**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server:**
   ```bash
   npm start
   # or
   yarn start
   ```

4. **Open your browser:**
   Navigate to `http://localhost:3000`

## 📁 Project Structure

```
nas-spectrum-visualizations/
├── src/
│   ├── components/
│   │   ├── IQSignalsChart.tsx      # IQ signals visualization
│   │   ├── DeepSenseSetupChart.tsx # DeepSense process visualization
│   │   └── ExportButton.tsx        # Export functionality
│   ├── data/
│   │   ├── iqSignals.ts            # IQ signals data generation
│   │   └── deepsenseConfig.ts      # DeepSense configuration
│   ├── styles/
│   │   └── globals.css              # Global styles with Tailwind
│   ├── utils/
│   │   ├── chartHelpers.ts          # Chart utilities
│   │   └── exportUtils.ts           # Export utilities
│   ├── App.tsx                      # Main application
│   └── index.tsx                    # Entry point
├── public/
│   └── index.html                   # HTML template
├── package.json                     # Dependencies
├── tailwind.config.js               # Tailwind configuration
└── README.md                        # This file
```

## 🎛️ Usage

### Navigation
- **IQ Signals & Channel Occupancy**: View WiFi signal analysis and channel detection
- **DeepSense Dataset Process**: Explore experimental setup and data processing

### Interactive Features
- **Zoom & Pan**: Click and drag on charts for detailed analysis
- **Hover Tooltips**: Get detailed information on data points
- **Toggle Comparisons**: Show/hide performance comparisons
- **Dark Mode**: Toggle between light and dark themes

### Export Options
1. **PNG**: High-quality raster images for presentations
2. **SVG**: Scalable vector graphics for web use
3. **PDF**: Complete reports with multiple charts
4. **JSON**: Structured data for further analysis
5. **CSV**: Tabular data for spreadsheet applications

## 🔧 Technical Details

### Dependencies
- **React 18**: Modern React with hooks
- **TypeScript**: Type-safe development
- **Chart.js**: Interactive charting library
- **Framer Motion**: Smooth animations
- **Tailwind CSS**: Utility-first styling
- **html2canvas**: Image export functionality
- **jsPDF**: PDF generation

### Performance
- **Optimized Rendering**: Efficient chart updates
- **Lazy Loading**: Components load on demand
- **Memory Management**: Proper cleanup of resources
- **Responsive Design**: Works on all screen sizes

## 📊 Data Sources

### IQ Signals
- **Format**: 128 samples, 2 channels (I, Q)
- **Frequency**: 2.4 GHz WiFi 802.11 a/g
- **Duration**: 6.4 μs per signal
- **Source**: DeepSense dataset simulation

### NAS Model Specifications
- **Parameters**: 9,188 (95% reduction vs baseline)
- **Accuracy**: 96.6% (13.6% improvement)
- **Latency**: 0.27ms (66% improvement)
- **Size**: 0.04MB (94% reduction)

### Baseline Model
- **Parameters**: 184,000
- **Accuracy**: 85.0%
- **Latency**: 0.8ms
- **Size**: 0.7MB

## 🎨 Customization

### Colors
The application uses a consistent color palette:
- **Primary**: #1f77b4 (Blue)
- **Secondary**: #2ca02c (Green)
- **Accent**: #d62728 (Red)
- **Warning**: #ff7f0e (Orange)

### Styling
- **Font**: Inter (Google Fonts)
- **Theme**: Dark/Light mode support
- **Animations**: Smooth transitions with Framer Motion
- **Responsive**: Mobile-first design

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Static Hosting
The built files in the `build/` directory can be deployed to:
- **Vercel**: `vercel --prod`
- **Netlify**: Drag and drop the build folder
- **GitHub Pages**: Use the build folder
- **AWS S3**: Upload build contents

### Environment Variables
No environment variables are required for basic functionality.

## 🐛 Troubleshooting

### Common Issues

1. **Charts not rendering:**
   - Ensure all dependencies are installed
   - Check browser console for errors
   - Verify Chart.js is properly imported

2. **Export functionality not working:**
   - Check if html2canvas and jsPDF are installed
   - Ensure proper element IDs are set
   - Verify browser permissions for downloads

3. **Styling issues:**
   - Confirm Tailwind CSS is properly configured
   - Check if PostCSS is installed
   - Verify CSS imports in index.tsx

### Performance Optimization
- Use React.memo for expensive components
- Implement virtual scrolling for large datasets
- Optimize chart rendering with proper data structures
- Use lazy loading for heavy components

## 📈 Future Enhancements

- **Real-time Data**: Live signal processing
- **3D Visualizations**: Three-dimensional signal analysis
- **Machine Learning**: Interactive model training
- **Collaboration**: Multi-user editing capabilities
- **API Integration**: Connect to real spectrum sensing systems

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is part of the NAS Spectrum Sensing research project. Please refer to the main project documentation for licensing information.

## 📞 Support

For technical support or questions:
- Check the troubleshooting section
- Review the code documentation
- Contact the development team

---

**Built with ❤️ for NAS Spectrum Sensing Research**

*Optimizing WiFi channel detection through Neural Architecture Search*




