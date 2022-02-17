import React, {useState} from 'react'
import AppLayout from '@/Layouts/AppLayout'
import useLang from "@/Hooks/useLang";
import Text from "@/Components/Front/Text";
import DataScience from "@/Components/Front/SVGS/Services/DataScience";
import {Link} from "@inertiajs/inertia-react";
import ChevronRight from "@/Components/Front/SVGS/ChevronRight";
import Header from "@/Components/Front/Header";
import Revisions from "@/Components/Front/SVGS/Services/Revisions";
import LineaData2 from "@/Components/Front/SVGS/LineaData2";
import ArrowBack from "@/Components/Front/SVGS/ArrowBack";

export default function ServicesDataScience(props) {

    const [lang, setLang] = useLang(props.locale);


    const textProps = {
        lang: lang, language: props.language,
    };


    return (
        <AppLayout {...props}>
            <Header textProps={textProps} locale={lang} language={props.language} setLang={setLang} activeItem={"services-systematic-reviews"}/>

            <section id="revision" className={"services-page"}>
                <div className={"back-arrow"}>

                </div>
                <div className="in-frame-inner">

                    <div className={"section-background"}>

                        <Revisions/>
                    </div>

                    <div className={"section-title"}>
                        <div className={"service-icon"}>
                            <LineaData2/>
                        </div>
                        <div className={"service-back-button"}>
                            <Link href={"/"}>
                                <ArrowBack/>
                            </Link>
                        </div>
                        <h1>
                            <span><Text {...textProps} str={"revisions-title-1"}/></span>
                            <span><Text {...textProps} str={"revisions-title-2"}/></span>
                        </h1>
                        <div className={"services-data-container"}>

                            <p>
                                <Text {...textProps} str={"revisions-text-1"} html={true}/>

                            </p>
                            <p>
                                <Text {...textProps} str={"revisions-text-1"} html={true}/>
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
