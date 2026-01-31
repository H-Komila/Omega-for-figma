import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { LuLayers } from "react-icons/lu";
import { IoGridOutline, IoInfiniteOutline } from "react-icons/io5";
import { HiOutlineDeviceMobile } from "react-icons/hi";
import { RiLayout6Line } from "react-icons/ri";
import { FaBootstrap } from "react-icons/fa";
import { BiMessageDetail } from "react-icons/bi";
import { FaRegBookmark } from "react-icons/fa6";

const Section = () => {
    const { t } = useTranslation();


    const features = [
        { id: 1, title: "50+ Unique Design Blocks", icon: <LuLayers />, bgColor: "bg-red-50", iconColor: "text-red-500", shadowColor: "shadow-red-400" },
        { id: 2, title: "Multiple Layouts", icon: <IoGridOutline />, bgColor: "bg-indigo-50", iconColor: "text-indigo-600", shadowColor: "shadow-indigo-300" },
        { id: 3, title: "Mobile First Design", icon: <HiOutlineDeviceMobile />, bgColor: "bg-yellow-50", iconColor: "text-yellow-500", shadowColor: "shadow-yellow-300" },
        { id: 4, title: "Fully Responsive", icon: <RiLayout6Line />, bgColor: "bg-blue-50", iconColor: "text-blue-600", shadowColor: "shadow-blue-300" },
        { id: 5, title: "Bootstrap 4 Framework", icon: <FaBootstrap />, bgColor: "bg-red-50", iconColor: "text-red-500", shadowColor: "shadow-red-300" },
        { id: 6, title: "Humanly Support", icon: <BiMessageDetail />, bgColor: "bg-green-50", iconColor: "text-green-500", shadowColor: "shadow-green-300" },
        { id: 7, title: "Lifetime Updates", icon: <IoInfiniteOutline />, bgColor: "bg-orange-50", iconColor: "text-orange-500", shadowColor: "shadow-orange-300" },
        { id: 8, title: "Rich Documentation", icon: <FaRegBookmark />, bgColor: "bg-indigo-50", iconColor: "text-indigo-600", shadowColor: "shadow-indigo-300" },
    ];


    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1 }
    };

    return (
        <section id='article' className="py-20 bg-gray-50/30">
            <div className="container mx-auto px-4">

                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center text-4xl md:text-6xl font-bold text-gray-900 mb-16 max-w-2xl mx-auto"
                >
                    {t("section.title") || "It's everything you'll ever need"}
                </motion.h1>


                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-14 "
                >
                    {features.map((item) => (
                        <motion.div
                            key={item.id}
                            variants={itemVariants}
                            whileHover={{ scale: 1.02, translateY: -5 }}

                            className={`flex items-center gap-5 bg-white p-6 rounded-2xl shadow-lg ${item.shadowColor} hover:shadow-2xl transition-all duration-300 border border-gray-100`}
                        >
                            <div className={`w-14 h-14 ${item.bgColor} ${item.iconColor} rounded-full flex items-center justify-center text-2xl shrink-0`}>
                                {item.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-800 leading-snug">
                                {item.title}
                            </h3>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Section;