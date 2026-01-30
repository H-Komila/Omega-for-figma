import React from 'react';
import { CiGrid42 } from "react-icons/ci";
import { HiOutlineChatBubbleLeftRight } from "react-icons/hi2";
import { HiOutlineDeviceMobile } from "react-icons/hi";
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const Article = () => {
    const { t } = useTranslation();

    // Kartalar uchun ma'lumotlar massivi
    const features = [
        {
            id: 1,
            icon: <CiGrid42 className="text-red-700 text-[30px]" />,
            title: t("article.title"),
            text: t("article.text"),
            bgColor: "bg-red-100",
            shadowColor: "shadow-red-300",
        },
        {
            id: 2,
            icon: <HiOutlineDeviceMobile className="text-blue-800 text-[30px]" />,
            title: t("article.title1"),
            text: t("article.text"),
            bgColor: "bg-blue-100",
            shadowColor: "shadow-blue-300",
        },
        {
            id: 3,
            icon: <HiOutlineChatBubbleLeftRight className="text-indigo-950 text-[30px]" />,
            title: t("article.title2"),
            text: t("article.text"),
            bgColor: "bg-indigo-100",
            shadowColor: "shadow-indigo-300",
        }
    ];

    return (
        <section className='bg-violet-950 overflow-hidden'>
            <div className='container mx-auto px-4 py-10 lg:py-20'>
                <div className='flex flex-col-reverse lg:flex-row items-center justify-between gap-12 py-10'>
                    
                    {/* Chap tomon: Kartalar ro'yxati */}
                    <motion.ul 
                        className='w-full lg:w-1/2 '
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={{
                            visible: { transition: { staggerChildren: 0.2 } }
                        }}
                    >
                        {features.map((item) => (
                            <motion.li 
                                key={item.id}
                                variants={{
                                    hidden: { opacity: 0, x: -50 },
                                    visible: { opacity: 1, x: 0 }
                                }}
                                whileHover={{ scale: 1.03 }}
                                className={`flex flex-col sm:flex-row items-start gap-4 mb-6 w-full bg-white rounded-3xl p-6 lg:p-7 shadow-[0_0_20px_0] ${item.shadowColor}`}
                            > 
                                <span className={`w-16 h-16 ${item.bgColor} rounded-full flex items-center justify-center shrink-0`}>
                                    {item.icon}
                                </span>

                                <span className="flex flex-col">
                                    <h2 className="text-xl lg:text-[26px] font-bold text-gray-800 mb-2">{item.title}</h2>
                                    <p className="text-gray-600 font-medium text-sm lg:text-[16px] leading-relaxed">{item.text}</p>
                                </span>
                            </motion.li>
                        ))}
                    </motion.ul>

                    {/* O'ng tomon: Matn va Tugma */}
                    <motion.div 
                        className='w-full lg:w-1/2 text-center lg:text-left'
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >
                        <h1 className='text-3xl sm:text-4xl lg:text-[60px] text-white font-bold mb-6 leading-tight'>
                            {t("article.subtitle")}
                        </h1>
                        <p className='text-lg lg:text-[21px] text-gray-400 font-normal leading-relaxed mb-8'>
                            {t("article.pages")}
                        </p>
                        <motion.button 
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className='px-10 py-4 text-white rounded-xl bg-red-500 text-xl font-semibold shadow-lg hover:bg-red-600 transition-colors'
                        >
                            {t("article.btn")}
                        </motion.button>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}

export default Article;