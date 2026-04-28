import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PredictionForm from '../components/PredictionForm';
import Dashboard from '../components/Dashboard';
import { Sprout } from 'lucide-react';

const Predict = () => {
  const [predictionData, setPredictionData] = useState(null);

  return (
    <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8 max-w-7xl">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10 text-center"
      >
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">Crop Yield Analysis</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">Enter your farm details below to generate a highly accurate yield prediction and personalized agronomic recommendations.</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Form Column */}
        <motion.div 
          className="lg:col-span-4"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="bg-white rounded-2xl shadow-xl shadow-green-900/5 border border-gray-100 p-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-green-400 to-emerald-600"></div>
            <h2 className="text-xl font-bold mb-6 text-gray-800">Farm Details</h2>
            <PredictionForm onPredictionSuccess={(data) => setPredictionData(data)} />
          </div>
        </motion.div>

        {/* Results Column */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            {predictionData ? (
              <motion.div
                key="results"
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="bg-white rounded-2xl shadow-xl shadow-green-900/5 p-6 border border-gray-100"
              >
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100">
                  <h2 className="text-2xl font-bold text-gray-800">Analysis Results</h2>
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Generated Successfully</span>
                </div>
                <Dashboard data={predictionData} />
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="bg-white/50 backdrop-blur-sm rounded-2xl shadow-sm p-12 border border-dashed border-green-200 flex flex-col items-center justify-center min-h-[500px] text-center"
              >
                <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-6">
                  <Sprout size={40} className="text-green-300" />
                </div>
                <h3 className="text-xl font-bold text-gray-700 mb-2">Awaiting Input</h3>
                <p className="text-gray-500 max-w-md">Please fill out the farm details form to the left. Once submitted, your comprehensive yield analysis and AI recommendations will appear here.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
      </div>
    </div>
  );
};

export default Predict;
