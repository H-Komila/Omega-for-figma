import React from 'react';
import Bg from './images/BG.png';
import Oval from './images/Oval.png';
import { useTranslation } from 'react-i18next';
import { MdEmail } from "react-icons/md";
import { HiArrowCircleUp } from "react-icons/hi";
import { motion, useScroll, useTransform } from 'framer-motion';

const Header = () => {
    const { t } = useTranslation();
    const { scrollY } = useScroll();
    const yTransform = useTransform(scrollY, [0, 500], [0, 100]);

    return (
        <header
            style={{ backgroundImage: `url(${Bg})` }}
            className="
                relative 
                w-full 
                bg-cover 
                bg-center 
                overflow-hidden
                py-24
                md:min-h-[750px]
                md:flex 
                md:items-center
            "
        >
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between">

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="max-w-[550px] w-full z-10"
                    >
                        <h1 className="text-[34px] sm:text-[40px] md:text-[56px] font-bold text-black/80 mb-5 leading-tight">
                            {t("header.title")}
                        </h1>

                        <p className="text-[16px] leading-relaxed sm:text-[18px] md:text-[21px] font-normal text-gray-600 mb-8">
                            {t("header.text")}
                        </p>

                        <form className="flex flex-col sm:flex-row w-full max-w-[500px] shadow-2xl rounded-lg overflow-hidden border border-white/20">
                            <div className="relative flex-1 bg-white">
                                <MdEmail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />
                                <input
                                    type="email"
                                    placeholder={t("header.email")}
                                    className="w-full pl-12 pr-4 py-5 focus:outline-none"
                                />
                            </div>
                            <button className="bg-[#ff6b6b] text-white px-8 py-5 font-bold hover:bg-[#ee5a5a] transition-all">
                                {t("header.btn")}
                            </button>
                        </form>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        className="relative w-full md:w-[600px] h-[380px] sm:h-[420px] md:h-[500px] mt-16 md:mt-0">
                   
                        <div className="absolute top-[5%] left-[5%] md:top-[10%] md:left-[10%] z-30">
                            <img
                                className="w-[250px] sm:w-[150px] md:w-[200px] rounded-full border-4 border-white shadow-lg"
                                src={Oval}
                                alt="Oval"
                            />
                        </div>

                        <motion.div
                            style={{ y: yTransform }}
                            transition={{ type: "spring", stiffness: 80 }}
                            className="absolute bottom-[10%] right-[5%] w-46 h-46 sm:w-32 sm:h-32 md:w-44 md:h-44 bg-blue-600 rounded-full flex items-center justify-center shadow-2xl z-40"
                        >
                            <div className="text-center text-white">
                                <HiArrowCircleUp className="text-4xl sm:text-2xl md:text-3xl mx-auto mb-1" />
                                <h2 className="text-5xl sm:text-3xl md:text-5xl font-black">39%</h2>
                                <p className="text-[12px] sm:text-[10px] md:text-[12px] uppercase font-medium">
                                    {t("header.page")}
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>

                </div>
            </div>
        </header>
    );
};

export default Header;
