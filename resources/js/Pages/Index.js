import React from 'react';
import {Link, Head} from '@inertiajs/inertia-react';
import Header from '@/Components/Front/Header';
import useLang from '@/Hooks/useLang';
import Text from '@/Components/Front/Text';
import Graph from "@/Components/Front/Graph";
import Rive, {Alignment, Fit, Layout} from 'rive-react'
import DemoCreateEls from "@/Components/Front/DemoCreateEls";



export default function Index(props) {

    const [lang, setLang] = useLang(props.locale);


    const textProps = {
        lang: lang,
        language: props.language,
    };
    return (
        <>
            <Header textProps={textProps} locale={lang} language={props.language} setLang={setLang}/>
            <section className="hero">
                <div className={"rive-container"}>
                    <Rive src="http://localhost/assets/hero-flow.riv"
                          layout={new Layout({ fit: Fit.Fill, alignment: Alignment.TopCenter })}
                    />

                </div>
                <div className="in-frame">

                    <Text {...textProps} str={"lang"}/>

                </div>
            </section>

            <section>
                <DemoCreateEls />

            </section>
            <section>

                <div className={"in-frame"}>

                    <Graph />

                </div>

            </section>
        </>
    );
}
