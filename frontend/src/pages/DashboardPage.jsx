import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Sprout, Loader2 } from 'lucide-react';

const DashboardPage = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const response = await axios.get('http://localhost:5001/api/prediction/history');
        if (response.data.success) {
          setHistory(response.data.data);
        }
      } catch (err) {
        setError('Failed to load history data. Please check if the server and database are running.');
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8 max-w-7xl">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10 text-center"
      >
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">Historical Dashboard</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">Review your past yield predictions and AI recommendations to track your farm's planning over time.</p>
      </motion.div>

      {loading ? (
        <div className="flex flex-col items-center justify-center min-h-[400px]">
          <Loader2 className="animate-spin text-green-600 mb-4" size={48} />
          <p className="text-gray-500">Loading history data...</p>
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 text-red-700 p-6 rounded-xl text-center max-w-2xl mx-auto">
          <p className="font-semibold">{error}</p>
        </div>
      ) : history.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center text-gray-500 max-w-2xl mx-auto">
          <Sprout size={48} className="mx-auto text-gray-300 mb-4" />
          <h3 className="text-xl font-bold text-gray-700 mb-2">No History Found</h3>
          <p>You haven't made any predictions yet, or your database is empty.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {history.map((item, index) => (
            <motion.div 
              key={item._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 hover:shadow-lg transition-shadow relative overflow-hidden group"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-green-500 group-hover:w-2 transition-all"></div>
              
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-xl text-gray-800 capitalize flex items-center gap-2">
                    {item.cropType}
                  </h3>
                  <div className="flex items-center text-sm text-gray-500 mt-1">
                    <MapPin size={14} className="mr-1" /> {item.location}
                  </div>
                </div>
                <div className="bg-green-50 text-green-700 px-3 py-1 rounded-lg text-center">
                  <span className="block text-xl font-black">{item.predictedYield}</span>
                  <span className="block text-[10px] uppercase tracking-wider font-semibold">Tons</span>
                </div>
              </div>

              <div className="space-y-2 mb-4 text-sm text-gray-600">
                <div className="flex justify-between border-b border-gray-50 pb-1">
                  <span>Season:</span> <span className="font-medium text-gray-800">{item.season}</span>
                </div>
                <div className="flex justify-between border-b border-gray-50 pb-1">
                  <span>Area:</span> <span className="font-medium text-gray-800">{item.area} Acres</span>
                </div>
                <div className="flex justify-between border-b border-gray-50 pb-1">
                  <span>Soil:</span> <span className="font-medium text-gray-800 capitalize">{item.soilType}</span>
                </div>
              </div>

              <div className="bg-gray-50 p-3 rounded-lg text-sm text-gray-700 line-clamp-3 italic">
                "{item.recommendation}"
              </div>

              <div className="mt-4 pt-4 border-t border-gray-100 flex items-center text-xs text-gray-400">
                <Calendar size={12} className="mr-1" />
                {new Date(item.createdAt).toLocaleDateString()}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
