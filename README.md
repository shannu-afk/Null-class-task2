# Finance Dashboard - Multi-Asset Chart

A modern, responsive React application for visualizing and comparing multiple financial assets on interactive charts.

## 🚀 Features

- **Multi-Asset Chart**: Display and compare multiple financial assets (Stocks, Crypto, Bonds, Gold, Real Estate, Commodities, Forex) on the same chart
- **Interactive Asset Selection**: Toggle assets on/off using checkboxes to customize chart display
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Real-time Updates**: Chart updates dynamically as assets are selected/deselected
- **Professional UI**: Modern gradient backgrounds, smooth animations, and clean typography
- **Advanced Charting**: Built with Chart.js for smooth line charts with tooltips, legends, and hover interactions

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## 🛠 Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/shannu-afk/null-class-task2
   cd my-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📖 Usage

1. **Select Assets**: Use the checkboxes in the asset selector panel to choose which financial assets to display on the chart.

2. **View Chart**: The multi-asset chart will display selected assets with different colors for easy comparison.

3. **Interact with Chart**:
   - Hover over data points to see detailed tooltips
   - Use the legend to identify different asset lines
   - The chart is fully responsive and adapts to different screen sizes

4. **Responsive Design**: The dashboard automatically adjusts layout for mobile and tablet devices.

## 🏗 Project Structure

```
my-app/
├── public/
│   ├── index.html
│   └── ...
├── src/
│   ├── components/
│   │   ├── AssetSelector.js
│   │   └── AssetSelector.css
│   ├── App.js
│   ├── App.css
│   ├── MultiAssetChart.js
│   ├── index.js
│   └── ...
├── package.json
└── README.md
```

## 🛠 Technologies Used

- **React**: Frontend framework
- **Chart.js**: Chart visualization library
- **react-chartjs-2**: React wrapper for Chart.js
- **CSS3**: Styling with modern features like gradients and flexbox

## 🎯 Key Components

### App.js
Main application component managing state and layout.

### MultiAssetChart.js
Handles chart rendering with dynamic datasets based on selected assets.

### AssetSelector.js
Provides UI for selecting/deselecting assets with custom checkboxes.

## 📱 Responsive Breakpoints

- **Desktop**: > 1024px
- **Tablet**: 768px - 1024px
- **Mobile**: < 768px

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.
