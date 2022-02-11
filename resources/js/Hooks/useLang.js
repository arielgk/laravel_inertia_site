import React from 'react';



const useLang = (locale) => {
    const [lang, setLang] = React.useState('');

    React.useEffect(() => {
        console.log(locale)
        const lang = locale
        if (lang) {
            setLang(lang);
        }
    }, []);

    const setLangToLocalStorage = (lang) => {
        console.log(lang , 'lang')
        setLang(lang);
    };

    return [lang, setLangToLocalStorage ];
};

export default useLang;
