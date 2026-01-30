import React, { useState, useEffect } from 'react';
import Logo from './images/logo.png';
import { FaPhone, FaGithub, FaBars, FaXmark } from "react-icons/fa6"; 
import { MdLightMode } from "react-icons/md";
import { IoFlashOffOutline } from "react-icons/io5";
import { useTranslation } from 'react-i18next';
import i18n from '../../i18n';


const Nav = () => {

    const {t} = useTranslation();

    const handleChangeLanguage = (e) => {
        i18n.changeLanguage(e.target.value);
    };


    const [isOpen, setIsOpen] = useState(false);
    const [darkMode, setDarkMode] = useState(
        () => localStorage.getItem("darkMode") === "true"
    );

    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
        localStorage.setItem("darkMode", darkMode);
    }, [darkMode]);

    return (
        <nav className="nav-container fixed w-full top-0 z-50 shadow-sm">
            <div className='container-omega'>
                <div className='flex justify-between items-center'>
                    
                    <img src={Logo} alt="Logo" className="h-8 w-auto logo-img z-50" />

                    <ul className='hidden md:flex items-center  gap-10'>
                        <li><a href="#" className="nav-link text-[18px] font-bold  hover:opacity-50">{t("nav.link")}</a></li>
                        <li><a href="#" className="nav-link text-[18px] font-bold  hover:opacity-50">{t("nav.link1")}</a></li>
                        <li><a href="#" className="nav-link text-[18px] font-bold  hover:opacity-50">{t("nav.link2")}</a></li>
                    </ul>

                    <div className='flex items-center gap-4'>
                        <div className="hidden sm:flex items-center gap-4">
                            <select value={i18n.language} onChange={handleChangeLanguage} className='select bg-transparent border-none text-[18px] font-bold text-gray-500  cursor-pointer'>
                                <option value="en">EN</option>
                                <option value="ru">RU</option>
                                <option value="uz">UZ</option>
                            </select>
                            <button onClick={() => setDarkMode(!darkMode)} className="p-1  rounded-full text-[26px]">
                                {darkMode ? <MdLightMode className="text-yellow-500" /> : <IoFlashOffOutline className="text-gray-900" />}
                            </button>
                            <FaPhone className="icon-phone text-2xl text-red-500" />
                            <FaGithub className="icon-github text-3xl" />
                        </div>

                     
                        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-3xl  z-50 nav-link">
                            {isOpen ? <FaXmark /> : <FaBars />}
                        </button>
                    </div>
                </div>
            </div>

           
            <div className={`fixed top-0 right-0 w-full h-[550px] rounded-b-[40px] mobile-dynamic transform ${isOpen ? "translate-y-0" : "-translate-y-full"} transition-transform duration-500 ease-in-out z-40 md:hidden flex flex-col items-center justify-center gap-8 shadow-2xl`}>
                <ul className='flex flex-col items-center gap-6 mobile-link text-[24px] font-bold'>
                    <li><a href="#" onClick={() => setIsOpen(false)}>Demos</a></li>
                    <li><a href="#" onClick={() => setIsOpen(false)}>Pages</a></li> 
                    <li><a href="#" onClick={() => setIsOpen(false)}>Support</a></li>
                </ul>
                <div className="flex gap-8  flex-col">
                     <select value={i18n.language} onChange={handleChangeLanguage} className='select bg-transparent border-none text-[22px] font-bold text-gray-500  cursor-pointer'>
                                <option value="en">EN</option>
                                <option value="ru">RU</option>
                                <option value="uz">UZ</option>
                            </select>
                            <button onClick={() => setDarkMode(!darkMode)} className="p-1  rounded-full text-[30px]">
                                {darkMode ? <MdLightMode className="text-yellow-500" /> : <IoFlashOffOutline className="text-gray-900" />}
                            </button>
                    <FaPhone className="text-white text-3xl text-red-500" />
                    <FaGithub className="text-white text-4xl text-black" />
                </div>
            </div>
        </nav>
    );
};

export default Nav;