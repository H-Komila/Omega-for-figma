import React from 'react'
import { useTranslation } from 'react-i18next'


const Slayder = () => {

    const {t} = useTranslation();

  return (
    <>
    
        <div>
            <div className='container'>
                <div>
                    <h1>{t("slayder.subtitle")}</h1>
                    <p>{t("slayder.page")}</p>
                    <ul>
                        <li>
                             
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    
    </>
  )
}

export default Slayder