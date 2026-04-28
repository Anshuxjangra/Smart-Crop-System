import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { CheckCircle, AlertTriangle, Lightbulb } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const Dashboard = ({ data }) => {
  if (!data) return null;

  // Chart configuration
  const chartData = {
    labels: ['Expected Regional Average', 'Your Predicted Yield'],
    datasets: [
      {
        label: `Yield (Tons) for ${data.area} acres`,
        data: [
          data.area * 1.5, // Dummy standard average for visual comparison
          data.predictedYield,
        ],
        backgroundColor: [
          'rgba(209, 213, 219, 0.6)', // Gray for average
          'rgba(16, 185, 129, 0.8)', // Green for predicted
        ],
        borderColor: [
          'rgb(156, 163, 175)',
          'rgb(5, 150, 105)',
        ],
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: `${data.cropType.charAt(0).toUpperCase() + data.cropType.slice(1)} Yield Comparison`,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Tons',
        }
      }
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white shadow">
          <p className="text-green-100 text-sm font-medium uppercase tracking-wider mb-1">Predicted Yield</p>
          <div className="flex items-end">
            <span className="text-4xl font-bold">{data.predictedYield}</span>
            <span className="ml-2 text-lg text-green-100 mb-1">Tons</span>
          </div>
          <p className="text-green-100 text-sm mt-2 flex items-center">
            <CheckCircle size={16} className="mr-1" /> Based on {data.area} acres of {data.soilType} soil
          </p>
        </div>

        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow">
          <p className="text-blue-100 text-sm font-medium uppercase tracking-wider mb-1">Crop & Location</p>
          <h3 className="text-2xl font-bold capitalize">{data.cropType}</h3>
          <p className="text-blue-100 mt-2 flex items-center capitalize">
            {data.location} | {data.season} Season
          </p>
        </div>
      </div>

      {/* AI Recommendation Section */}
      <div className="bg-yellow-50 rounded-xl p-6 border border-yellow-200">
        <div className="flex items-center mb-3">
          <Lightbulb className="text-yellow-500 mr-2" size={24} />
          <h3 className="text-lg font-bold text-yellow-800">AI Agronomist Recommendations</h3>
        </div>
        <div className="text-yellow-900 leading-relaxed whitespace-pre-line bg-white bg-opacity-60 p-4 rounded-lg border border-yellow-100">
          {data.recommendation}
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm mt-6">
        <div className="h-64 w-full flex justify-center">
          <Bar data={chartData} options={chartOptions} />
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
