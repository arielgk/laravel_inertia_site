import React, {useState} from 'react'
import AppLayout from '@/Layouts/AppLayout'
import useLang from "@/Hooks/useLang";
import Text from "@/Components/Front/Text";

import {Link} from "@inertiajs/inertia-react";
import ChevronRight from "@/Components/Front/SVGS/ChevronRight";
import Header from "@/Components/Front/Header";

import ArrowBack from "@/Components/Front/SVGS/ArrowBack";

import LineaMeta from "@/Components/Front/SVGS/LineaMeta";
import MetaAnalysis from "@/Components/Front/SVGS/Services/MetaAnalysis";
import Gad from "@/Components/Front/PNGS/grad-ma.png";

export default function ServicesDataScience(props) {

    const [lang, setLang] = useLang(props.locale);


    const textProps = {
        lang: lang, language: props.language,
    };


    return (
        <AppLayout {...props}>
            <Header textProps={textProps} locale={lang} language={props.language} setLang={setLang} activeItem={"services-meta-analysis"}/>

            <section id="meta" className={"services-page"}>
                <div className={"back-arrow"}>

                </div>
                <div className="in-frame-inner">
                    <div className={"section-gradient"}>
                        <img src={Gad} alt=""/>
                    </div>
                    <div className={"section-background"}>

                        <MetaAnalysis/>
                    </div>

                    <div className={"section-title"}>
                        <div className={"service-icon"}>
                            <LineaMeta/>
                        </div>
                        <div className={"service-back-button"}>
                            <Link href={"/"}>
                                <ArrowBack/>
                            </Link>
                        </div>
                        <h1>
                            <span><Text {...textProps} str={"meta-title-1"}/></span>
                            <span><Text {...textProps} str={"meta-title-2"}/></span>
                        </h1>
                        <div className={"services-data-container"}>

                        <p>
                            <Text {...textProps} str={"meta-text-1"} html={true}/>
                        </p>
                        <p>
                            <Text {...textProps} str={"meta-text-2"} html={true}/>
                        </p>
                        </div>

                    </div>



                    <div className={"back-button"}>
                        <Link href={"/"}>

                            <button>
                                <ChevronRight/> <Text {...textProps} str={"back"}/>
                            </button>
                        </Link>
                    </div>
                </div>
            </section>
        </AppLayout>

    )
}
