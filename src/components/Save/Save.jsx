import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import Oval from "./image/Oval.png";
import Opa from "./image/opa.jpg";

const Save = () => {
  const { t } = useTranslation();

  return (
    <section id="save" className='py-16 lg:py-24 overflow-hidden relative '>
      <div className='container mx-auto px-4 relative'>
        
        {/* AYLANUVCHI FON (OVAL) */}
        <motion.div 
          className='absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-0 opacity-30 pointer-events-none'
          animate={{ rotate: 360 }}
          transition={{ 
            duration: 20, 
            repeat: Infinity, 
            ease: "linear" 
          }}
        >
          <img 
            src={Oval} 
            alt="background decoration" 
            className='w-[500px] md:w-[700px] lg:w-[900px] max-w-none' 
          />
        </motion.div>

        <div className='flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16 relative z-10'>
          
          {/* Matn qismi */}
          <motion.div 
            className='w-full lg:w-1/2 text-center lg:text-left'
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h1 className='text-3xl md:text-5xl lg:text-[50px]  font-bold mb-6 leading-tight'>
              {t("save.title")}
            </h1>
            <p className='text-lg md:text-[21px] text-gray-600 font-normal mb-8 leading-relaxed max-w-[535px] mx-auto lg:mx-0'>
              {t("save.text")}
            </p>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className='px-10 py-4 text-xl font-medium bg-red-500 rounded-xl text-white shadow-lg hover:bg-red-600 transition-colors'
            >
              {t("save.btn")}
            </motion.button>
          </motion.div>

          {/* Rasm qismi (Opa) */}
          <motion.div 
            className='w-full lg:w-1/2 flex justify-center lg:justify-end'
            initial={{ opacity: 0, scale: 0.8, x: 50 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className='relative'>
              <img 
                src={Opa} 
                alt="Feature illustration" 
                className='w-full max-w-[500px] h-auto rounded-[40px] shadow-2xl relative z-10' 
              />
              {/* Rasm orqasidagi dekorativ effekt */}
              <div className='absolute -inset-4 bg-red-50 rounded-[45px] -z-10 blur-xl opacity-50'></div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Save;