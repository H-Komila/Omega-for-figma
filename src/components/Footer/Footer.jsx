import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { AiFillTwitterCircle, AiFillGoogleCircle } from "react-icons/ai";
import { FaFacebook } from "react-icons/fa";
import Logo from './images/logo.png';

const Footer = () => {
    const { t } = useTranslation();

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" }
        }
    };

    return (
        <footer id="footer" className='py-16 bg-white border-t border-gray-100'>
            <div className='container mx-auto px-4'>
                <motion.ul
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-5 justify-items-center text-center lg:text-left'
                >

                    <motion.li variants={itemVariants} className='col-span-1 sm:col-span-2 lg:col-span-1 flex flex-col items-center lg:items-start'>
                        <img className='w-28 mb-6' src={Logo} alt="Logo" />
                        <p className='text-[16px] text-gray-500 mb-6 leading-relaxed'>
                            {t("footer.text")}
                        </p>
                        <div className='flex gap-4 justify-center lg:justify-start'>
                            {[
                                { icon: <AiFillTwitterCircle />, color: 'text-blue-400', hover: 'text-blue-500' },
                                { icon: <FaFacebook />, color: 'text-blue-800', hover: 'text-blue-900' },
                                { icon: <AiFillGoogleCircle />, color: 'text-red-400', hover: 'text-red-500' }
                            ].map((social, index) => (
                                <motion.span
                                    key={index}
                                    whileHover={{ y: -5, scale: 1.1 }}
                                    className={`${social.color} hover:${social.hover} text-[40px] cursor-pointer transition-colors`}
                                >
                                    {social.icon}
                                </motion.span>
                            ))}
                        </div>
                    </motion.li>


                    <motion.li variants={itemVariants}>
                        <h1 className='text-[20px] font-bold mb-6 text-gray-700'>{t("footer.title")}</h1>
                        <div className='space-y-3'>
                            {[t("footer.text1"), t("footer.text2"), t("footer.text3")].map((item, i) => (
                                <motion.p key={i} whileHover={{ x: 5 }} className='text-[16px] text-gray-500 font-medium cursor-pointer hover:text-red-500 transition-all'>
                                    {item}
                                </motion.p>
                            ))}
                        </div>
                    </motion.li>

                    <motion.li variants={itemVariants}>
                        <h1 className='text-[20px] font-bold mb-6 text-gray-700'>{t("footer.title1")}</h1>
                        <div className='space-y-3'>
                            {[t("footer.text4"), t("footer.text5"), t("footer.text6")].map((item, i) => (
                                <motion.p key={i} whileHover={{ x: 5 }} className='text-[16px] text-gray-500 font-medium cursor-pointer hover:text-red-500 transition-all'>
                                    {item}
                                </motion.p>
                            ))}
                        </div>
                    </motion.li>


                    <motion.li variants={itemVariants}>
                        <h1 className='text-[20px] font-bold mb-6 text-gray-700'>{t("footer.title2")}</h1>
                        <div className='space-y-3'>
                            {[t("footer.text7"), t("footer.text8")].map((item, i) => (
                                <motion.p key={i} whileHover={{ x: 5 }} className='text-[16px] text-gray-500 font-medium cursor-pointer hover:text-red-500 transition-all'>
                                    {item}
                                </motion.p>
                            ))}
                        </div>
                    </motion.li>

                    <motion.li variants={itemVariants}>
                        <h1 className='text-[20px] font-bold mb-6 text-gray-700'>{t("footer.title3")}</h1>
                        <div className='space-y-3'>
                            <a href="mailto:support@uxtheme.net" className='block'>
                                <p className='text-[16px] text-blue-700 font-semibold hover:underline underline-offset-4'>
                                    support@uxtheme.net
                                </p>
                            </a>
                            <a href="tel:+13339434391435" className='block'>
                                <p className='text-[16px] text-blue-700 font-semibold hover:underline underline-offset-4'>
                                    +133-394-3439-1435
                                </p>
                            </a>
                        </div>
                    </motion.li>
                </motion.ul>
            </div>
        </footer>
    );
}

export default Footer;