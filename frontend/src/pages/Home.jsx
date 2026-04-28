import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, TrendingUp, Cpu } from 'lucide-react';

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden bg-gradient-to-b from-green-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-6">
              Smarter Farming with <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-500">AI Intelligence</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 leading-relaxed max-w-2xl mx-auto">
              Predict your crop yield with high accuracy and get personalized, AI-driven agronomy recommendations tailored exactly to your soil and location.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/predict">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto px-8 py-4 bg-green-600 text-white rounded-full font-bold text-lg shadow-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                >
                  Start Predicting <ArrowRight size={20} />
                </motion.button>
              </Link>
              <Link to="/dashboard">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto px-8 py-4 bg-white text-green-700 border-2 border-green-200 rounded-full font-bold text-lg shadow-sm hover:border-green-300 hover:bg-green-50 transition-colors flex items-center justify-center"
                >
                  View History
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Decorative Background Elements */}
        <div className="absolute top-1/4 left-10 w-72 h-72 bg-green-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-1/3 right-10 w-72 h-72 bg-emerald-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why choose AgriSmart AI?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Our platform combines traditional agricultural models with cutting-edge generative AI to give you the best insights.</p>
          </div>

          <motion.div 
            className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {[
              { icon: <TrendingUp className="text-green-600" size={32} />, title: 'Yield Prediction', desc: 'Accurate estimations based on crop type, area, and specific soil conditions.' },
              { icon: <Cpu className="text-emerald-600" size={32} />, title: 'AI Agronomist', desc: 'Get instant, tailored advice from Gemini AI on fertilizers and best practices.' },
              { icon: <Leaf className="text-teal-600" size={32} />, title: 'Sustainable Growth', desc: 'Optimize your resources to ensure maximum output with minimal waste.' }
            ].map((feature, idx) => (
              <motion.div key={idx} variants={itemVariants} className="bg-green-50/50 rounded-2xl p-8 border border-green-100 hover:shadow-lg transition-shadow">
                <div className="bg-white w-14 h-14 rounded-xl shadow-sm flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
