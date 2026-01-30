import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import Oka from './images/oka.jpg';
import Oval from './images/Oval.png';

const Aside = () => {
    const { t } = useTranslation();

    return (
        <section className='py-16 lg:py-24 overflow-hidden relative'>
            <div className='container mx-auto px-4 relative'>
                
                {/* DUMALOQ RASM (OVAL) - Markazda fon sifatida */}
                <motion.div 
                    className='absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-0 pointer-events-none opacity-40'
                    animate={{ 
                        scale: [1, 1.1, 1],
                        rotate: [0, 10, 0]
                    }}
                    transition={{ 
                        duration: 8, 
                        repeat: Infinity,
                        ease: "easeInOut" 
                    }}
                >
                    <img 
                        src={Oval} 
                        alt="bg-decoration" 
                        className='w-[400px] md:w-[600px] lg:w-[800px] max-w-none'
                    />
                </motion.div>

                <div className='flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20 relative z-10'>
                    
                    <motion.div 
                        className='w-full lg:w-1/2 text-center lg:text-left'
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <h1 className='text-4xl md:text-5xl lg:text-[56px]  font-bold mb-6 leading-tight'>
                            {t("aside.title")}
                        </h1>
                        <p className='text-lg md:text-[21px] text-gray-500 font-normal mb-8 leading-relaxed max-w-[520px] mx-auto lg:mx-0'>
                            {t("aside.text")}
                        </p>
                        <motion.button 
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className='px-10 py-4 text-white rounded-xl bg-red-500 text-xl font-semibold shadow-lg hover:bg-red-600 transition-colors'
                        >
                            {t("aside.btn")}
                        </motion.button>
                    </motion.div>

              
                    <motion.div 
                        className='w-full lg:w-1/2'
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: true }}
                    >
                        <div className='relative flex justify-center'>
                            <img 
                                src={Oka} 
                                alt="Main section" 
                                className='w-full max-w-[550px] h-auto rounded-[30px] shadow-2xl relative z-10'
                            />
                            
                            <div className='absolute -inset-4 bg-blue-500 blur-2xl -z-10 rounded-full opacity-60'></div>
                        </div>
                    </motion.div>
                    
                </div>
            </div>
        </section>
    );
}

export default Aside;