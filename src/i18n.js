import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enTranslation from "../public/Locols/en.json";
import ruTranslation from "../public/Locols/ru.json";
import uzTranslation from "../public/Locols/uz.json";

i18n
 
.use(initReactI18next)
.init({
    resources:{
        en: {translation: enTranslation},
        ru: {translation: ruTranslation},
        uz: {translation: uzTranslation},
    },
    lng: "en",
    fallbackLng: "ru",
    debug: true,
    interpolition:{
        escapeValue: false,
    },
})

export default i18n;