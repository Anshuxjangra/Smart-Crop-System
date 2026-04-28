import React, { useState } from 'react';
import axios from 'axios';
import { Loader2 } from 'lucide-react';

const PredictionForm = ({ onPredictionSuccess }) => {
  const [formData, setFormData] = useState({
    location: '',
    cropType: '',
    season: '',
    area: '',
    soilType: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const response = await axios.post('http://localhost:5001/api/prediction/predict', {
        ...formData,
        area: parseFloat(formData.area)
      });
      
      if (response.data.success) {
        onPredictionSuccess(response.data.data);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'An error occurred while fetching prediction.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && (
        <div className="p-3 bg-red-100 text-red-700 rounded-lg text-sm border border-red-200">
          {error}
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
        <input 
          type="text" 
          name="location" 
          required 
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-colors bg-white"
          placeholder="e.g. Punjab, California"
          value={formData.location}
          onChange={handleChange}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Crop Type</label>
        <select 
          name="cropType" 
          required 
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-colors bg-white"
          value={formData.cropType}
          onChange={handleChange}
        >
          <option value="">Select Crop</option>
          <option value="wheat">Wheat</option>
          <option value="rice">Rice</option>
          <option value="corn">Corn</option>
          <option value="soybean">Soybean</option>
          <option value="cotton">Cotton</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Season</label>
        <select 
          name="season" 
          required 
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-colors bg-white"
          value={formData.season}
          onChange={handleChange}
        >
          <option value="">Select Season</option>
          <option value="Kharif">Kharif (Monsoon)</option>
          <option value="Rabi">Rabi (Winter)</option>
          <option value="Zaid">Zaid (Summer)</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Area (Acres)</label>
        <input 
          type="number" 
          name="area" 
          required 
          min="0.1" 
          step="0.1"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-colors bg-white"
          placeholder="e.g. 5.5"
          value={formData.area}
          onChange={handleChange}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Soil Type</label>
        <select 
          name="soilType" 
          required 
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-colors bg-white"
          value={formData.soilType}
          onChange={handleChange}
        >
          <option value="">Select Soil Type</option>
          <option value="clay">Clay</option>
          <option value="sandy">Sandy</option>
          <option value="loamy">Loamy</option>
          <option value="silt">Silt</option>
        </select>
      </div>

      <button 
        type="submit" 
        disabled={loading}
        className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg transition-colors flex justify-center items-center mt-6 disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {loading ? (
          <>
            <Loader2 className="animate-spin mr-2" size={20} />
            Analyzing Data...
          </>
        ) : (
          'Predict Yield & Get Recommendations'
        )}
      </button>
    </form>
  );
};

export default PredictionForm;
