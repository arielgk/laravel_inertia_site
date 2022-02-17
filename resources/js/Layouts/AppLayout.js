import React from 'react';
import Header from "@/Components/Front/Header";
import Footer from "@/Components/Front/Footer";
import useLang from "@/Hooks/useLang";

export default function AppLayout(props) {
    const [lang, setLang] = useLang(props.locale);

    console.log(props.locale)
    const textProps = {
        lang: lang, language: props.language,
    };


    return (
       <div>
           <Header textProps={textProps} locale={lang} language={props.language} setLang={setLang}/>
           {lang}
                {props.children}
           {/*<Footer/>*/}
        </div>
    );
}
