import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { MdEmail } from "react-icons/md";
import Nima from './images/nima.jpg';
import Copy from './images/copy.png';

const Now = () => {
    const { t } = useTranslation();

    return (
        <section className='py-20 lg:py-32 relative overflow-hidden bg-purple-950 opacity-90'>
            <div className='container mx-auto px-4 relative'>
                
                
                <motion.div 
                    className='absolute left-[-10%] top-[-20%] z-0 opacity-20 pointer-events-none'
                    animate={{ rotate: 360 }}
                    transition={{ 
                        duration: 25, 
                        repeat: Infinity, 
                        ease: "linear" 
                    }}
                >
                    <img 
                        src={Copy} 
                        alt="bg-decoration" 
                        className='w-[600px] lg:w-[900px] max-w-none' 
                    />
                </motion.div>

                <div className='flex flex-col lg:flex-row items-center justify-between gap-16 relative z-10'>
                    
                   
                    <motion.div 
                        className='w-full lg:w-1/2 flex justify-center'
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <div className='relative'>
                            <img 
                                src={Nima} 
                                alt="Main Visual" 
                                className='w-full max-w-[500px] h-auto rounded-[40px] shadow-2xl relative z-10' 
                            />
                            
                            <div className='absolute -inset-6 bg-red-100/50 rounded-full blur-3xl -z-10'></div>
                        </div>
                    </motion.div>

                    <motion.div 
                        className='w-full lg:w-1/2 text-center lg:text-left'
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <h1 className='text-4xl md:text-[60px] font-bold text-black mb-6 leading-tight'>
                            {t("now.subtitle")}
                        </h1>
                        <p className='text-lg md:text-[21px] text-gray-500 font-normal mb-10 max-w-[520px] mx-auto lg:mx-0'>
                            {t("now.page")}
                        </p>

                        <form 
                            onSubmit={(e) => e.preventDefault()}
                            className='relative max-w-[500px] mx-auto lg:mx-0'
                        >
                            <div className='relative flex flex-col sm:flex-row gap-4'>
                                <div className='relative flex-1'>
                                    <MdEmail className='absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-2xl' />
                                    <input 
                                        className='w-full pl-12 pr-6 py-5 border-2 border-gray-100 bg-white rounded-2xl focus:border-red-400 outline-none transition-all shadow-sm text-lg'
                                        type="email" 
                                        placeholder={t("now.title")} 
                                    />
                                </div>
                                <motion.button 
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.97 }}
                                    className='px-10 py-5 bg-red-500 text-white rounded-2xl font-bold text-lg shadow-lg hover:bg-red-600 transition-colors whitespace-nowrap'
                                >
                                    {t("now.text")}
                                </motion.button>
                            </div>
                        </form>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}

export default Now;