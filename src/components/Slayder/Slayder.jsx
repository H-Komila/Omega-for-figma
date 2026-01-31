import React from 'react';
import Slider from "react-slick";
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Nimadir from './images/Nimadir.png';
import Oval from './images/Oval.png';

const Slayder = () => {
    const { t } = useTranslation();

    const settings = {
        dots: true,
        infinite: true,
        speed: 800,
        slidesToShow: 1, 
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        responsive: [
            {
                breakpoint: 1024, 
                settings: {
                    slidesToShow: 1,
                }
            },
            {
                breakpoint: 768, 
                settings: {
                    slidesToShow: 1,
                    arrows: false, 
                }
            }
        ]
    };
    const slidesData = [
        { id: 1, img: Nimadir, title: t("slayder.title"), name: t("slayder.text"), job: t("slayder.text1") },
        { id: 2, img: Oval, title: t("slayder.title"), name: t("slayder.text2"), job: t("slayder.text") },
        { id: 3, img: Nimadir, title: t("slayder.title"), name: t("slayder.text"), job: t("slayder.text1") },
        { id: 4, img: Oval, title: t("slayder.title"), name: t("slayder.text2"), job: t("slayder.text") },
    ];
    return (
        <section className='py-20 overflow-hidden'>
            <div className='container mx-auto px-4'>
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className='text-center mb-16'
                >
                    <h1 className='text-3xl md:text-[60px] font-bold mb-5 leading-tight'>
                        {t("slayder.subtitle")}
                    </h1>
                    <p className='text-lg md:text-[21px] font-normal text-gray-500 max-w-2xl mx-auto'>
                        {t("slayder.page")}
                    </p>
                </motion.div>
                <div className='flex justify-center items-center'>
                    <div className='slayder-wrapper pb-10 w-full max-w-[800px] mx-auto'>
                        <Slider {...settings}>
                            {slidesData.map((slide) => (
                                <div key={slide.id} className='px-4 '> {/* Kartalar orasidagi masofa */}
                                    <div className='p-6 md:p-8 border-[6px] border-gray-200 rounded-[32px] bg-white hover:border-gray-500 transition-colors duration-300 min-h-[250px] shadow-sm'>
                                        <h2 className='text-lg md:text-[21px] font-normal text-gray-900 mb-6 italic'>
                                            "{slide.title}"
                                        </h2>
                                        <div className='flex gap-5 items-center'>
                                            <div className='w-16 h-16 rounded-full overflow-hidden bg-gray-100 flex-shrink-0'>
                                                <img className='w-full h-full object-cover' src={slide.img} alt={slide.name} />
                                            </div>
                                            <span>
                                                <p className='text-[18px] md:text-[21px] font-bold text-gray-800'>{slide.name}</p>
                                                <p className='text-[14px] md:text-[16px] font-normal text-gray-500'>{slide.job}</p>
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </Slider>
                    </div>
                </div>
            </div>
            <style jsx="true">{`
                .slick-dots li button:before { font-size: 12px; color: #383838; margin-top: 20px }
                .slick-dots li.slick-active button:before { color: #0051ff; }
                .slick-prev:before, .slick-next:before {  color: #0763f6; font-size: 30px; }
            `}</style>
        </section>
    );
}

export default Slayder;