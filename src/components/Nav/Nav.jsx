import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './images/logo.png';
import { FaPhone, FaGithub, FaBars, FaXmark } from "react-icons/fa6";
import { MdLightMode } from "react-icons/md";
import { IoFlashOffOutline } from "react-icons/io5";
import { useTranslation } from 'react-i18next';
import i18n from '../../i18n';

const Nav = () => {
    const { t } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const [darkMode, setDarkMode] = useState(
        () => localStorage.getItem("darkMode") === "true"
    );

    const handleChangeLanguage = (e) => {
        i18n.changeLanguage(e.target.value);
    };

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
        localStorage.setItem("darkMode", darkMode);
    }, [darkMode]);

    const menuVariants = {
        closed: { y: "-100%", transition: { duration: 0.5, ease: "easeInOut" } },
        opened: { y: 0, transition: { duration: 0.5, ease: "easeInOut" } }
    };

    
    const navLinks = [
        { name: t("nav.link") || "Article", id: "#article" },
        { name: t("nav.link1") || "Save", id: "#save" },
        { name: t("nav.link2") || "Contact", id: "#footer" },
    ];

    return (
        <nav className="nav-container fixed w-full top-0 z-50 backdrop-blur-md shadow-sm transition-colors duration-300">
            <div className='container mx-auto px-4 py-4'>
                <div className='container-omega'>
                    <div className='flex justify-between items-center'>
                        
                        <motion.img
                            whileHover={{ scale: 1.1 }}
                            src={Logo}
                            alt="Logo"
                            className="h-8 w-auto z-50 cursor-pointer"
                        />

                        <ul className='hidden md:flex items-center gap-10'>
                            {navLinks.map((link, index) => (
                                <motion.li key={index} whileHover={{ y: -2 }}>
                                    <a href={link.id} className="text-[18px] font-bold dark:text-white hover:text-red-500 transition-colors">
                                        {link.name}
                                    </a>
                                </motion.li>
                            ))}
                        </ul>

                        <div className='flex items-center gap-4'>
                            <div className="hidden sm:flex items-center gap-6">
                                <select
                                    value={i18n.language}
                                    onChange={handleChangeLanguage}
                                    className='bg-transparent border-none text-[16px] font-bold cursor-pointer dark:text-white outline-none'
                                >
                                    <option className='text-black' value="en">EN</option>
                                    <option className='text-black' value="ru">RU</option>
                                    <option className='text-black' value="uz">UZ</option>
                                </select>

                                <motion.button
                                    whileTap={{ rotate: 180 }}
                                    onClick={() => setDarkMode(!darkMode)}
                                    className="text-[24px] dark:text-white"
                                >
                                    {darkMode ? <MdLightMode className="text-yellow-500" /> : <IoFlashOffOutline />}
                                </motion.button>

                                <motion.a
                                    whileHover={{ scale: 1.2 }}
                                    href="tel:+998901234567" 
                                    className="text-2xl text-red-500"
                                >
                                    <FaPhone />
                                </motion.a>

                                <motion.a
                                    whileHover={{ scale: 1.2, rotate: 10 }}
                                    href="https://github.com/H-Komila" 
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-3xl dark:text-white"
                                >
                                    <FaGithub />
                                </motion.a>
                            </div>

                           
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                className="md:hidden text-3xl z-50 dark:text-white relative"
                            >
                                {isOpen ? <FaXmark /> : <FaBars />}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial="closed"
                        animate="opened"
                        exit="closed"
                        variants={menuVariants}
                        className="fixed top-0 right-0 w-full h-screen bg-white dark:bg-gray-900 z-40 flex flex-col items-center justify-center gap-10 shadow-2xl"
                    >
                        <ul className='flex flex-col items-center gap-8 text-[24px] font-bold dark:text-white'>
                            {navLinks.map((link, index) => (
                                <li key={index}>
                                    <a href={link.id} onClick={() => setIsOpen(false)}>
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>

                        <div className="flex items-center gap-8">
                            <motion.a whileTap={{ scale: 0.9 }} href="tel:+998901234567" className="text-4xl text-red-500"><FaPhone /></motion.a>
                            <motion.a whileTap={{ scale: 0.9 }} href="https://github.com" className="text-5xl dark:text-white"><FaGithub /></motion.a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Nav;