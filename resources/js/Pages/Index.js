import React, {useEffect} from 'react';
import {Link, Head} from '@inertiajs/inertia-react';
import Header from '@/Components/Front/Header';
import useLang from '@/Hooks/useLang';
import Text from '@/Components/Front/Text';
import Graph from "@/Components/Front/Graph";
import Rive, {Alignment, Fit, Layout} from 'rive-react'
import DemoCreateEls from "@/Components/Front/DemoCreateEls";
import Ratio from "@/Plugins/Ratio";
import ParallaxBA from "@/Components/Front/ParallaxBA";
import Graph2 from "@/Components/Front/Graph2";
import ASScroll from "@ashthornton/asscroll";
import DarkPlanet from "@/Components/Front/PNGS/DarkPlanet.png";
import Step1 from "@/Components/Front/SVGS/Step1";
import Footer from "@/Components/Front/Footer";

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
                <Ratio ratio={1.29 / 1} className={"rive-container"} style={{display: "flex", alignItems: 'center'}}>
                    <Rive src="http://localhost/assets/hero-flow.riv"
                          layout={new Layout({fit: Fit.Fill, alignment: Alignment.TopCenter})}
                    />

                </Ratio>
                <div className="in-frame">

                    <div className={"hero-content"}>

                        {/*<Text {...textProps} str={"lang"}/>*/}
                        <h1 className="hero-title text-1"><Text {...textProps} str={"unleash"}/></h1>
                        <h1 className="hero-title text-2"><Text {...textProps} str={"the-power"}/></h1>
                        <h1 className="hero-title text-3"><Text {...textProps} str={"of-data"}/></h1>
                        <h3 className="hero-subtitle">
                            <Text {...textProps} str={"hero-text"}/>
                        </h3>
                        <div className="hero-action">
                            <button className={"btn"} role={"button"}>
                                <Text {...textProps} str={"hero-action"}/></button>

                        </div>
                    </div>

                </div>
                <div className={"graph2-container"}>

                    <Graph2/>
                </div>
            </section>

            <section id="wdd">
                <div className={'section-background'}>
                    {/*<DarkPlanet/>*/}
                    <img src={DarkPlanet} alt=""/>
                </div>
                <div className={"in-frame-inner"}>

                    <div className={'top'}>
                        <div className={"what-we-do"}>
                            <h1><Text {...textProps} str={'what-we-do'}/></h1>
                            <p><Text {...textProps} str={'what-we-do-text'}/></p>
                        </div>
                    </div>
                    <div className="dot"><span></span></div>

                    <div className={"rwd"}>
                        <h1><Text {...textProps} str={"real-word-data"}/></h1>
                        <p>
                            <Text {...textProps} str={"real-word-data-text"}/>
                        </p>
                    </div>

                    <div className={"step-1-container"}>
                        <Step1/>

                    </div>
                    <div className={"middle"}>


                        <div className={"available-data"}>
                            <h1><Text {...textProps} str={"available-data"}/></h1>
                            <p>
                                <Text {...textProps} str={"available-data-text"}/>
                            </p>

                        </div>
                        <div className={"data-generation"}>
                            <h1><Text {...textProps} str={"data-generation"}/></h1>
                            <p>
                                <Text {...textProps} str={"data-generation-text"}/>
                            </p>
                        </div>
                    </div>
                    <div className={"processing"}>
                        <h1><Text {...textProps} str={"processing"}/></h1>
                        <p><Text {...textProps} str={"processing-text"}/></p>

                    </div>

                </div>
            </section>

            <section>

                <div className={"in-frame"}>

                    <Graph/>

                </div>

            </section>

            <section className={"ba"}>
                <div className={"in-frame"}>

                    <DemoCreateEls/>
                </div>

            </section>
            {/*<section className="footer">*/}
            {/*    <div className={"in-frame"}>*/}
            {/*        <ParallaxBA/>*/}
            {/*    </div>*/}
            {/*</section>*/}
            {/*<section>*/}
            {/*    <ParallaxBA/>*/}
            {/*</section>*/}
            <section className={"services"}>
                <h1><Text {...textProps} str={"services"}/></h1>
            </section>
            <Footer/>
        </>
    );
}
