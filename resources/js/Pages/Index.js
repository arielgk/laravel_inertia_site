import React, {useEffect} from 'react';
import {Link, Head} from '@inertiajs/inertia-react';
import Header from '@/Components/Front/Header';
import useLang from '@/Hooks/useLang';
import Text from '@/Components/Front/Text';
import Graph5 from "@/Components/Front/Graph5";
import Rive, {Alignment, Fit, Layout} from 'rive-react'
import DemoCreateEls from "@/Components/Front/DemoCreateEls";
import Ratio from "@/Plugins/Ratio";
import ParallaxBA from "@/Components/Front/ParallaxBA";
import Graph2 from "@/Components/Front/Graph2";
import ASScroll from "@ashthornton/asscroll";
import DarkPlanet from "@/Components/Front/PNGS/DarkPlanet.png";
import Step1 from "@/Components/Front/SVGS/Step1";
import Footer from "@/Components/Front/Footer";
import Zoom from 'react-reveal/Zoom';
import Fade from "react-reveal/Fade";
import Step2 from "@/Components/Front/SVGS/Step2";
import Step3 from "@/Components/Front/SVGS/Step3";
import LineaGraph from "@/Components/Front/SVGS/LineaGraph";
import LineaDb from "@/Components/Front/SVGS/LineaDb";
import LineaData from "@/Components/Front/SVGS/LineaData";
import Circle from "@/Components/Front/SVGS/Circle";
import Bar from "@/Components/Front/SVGS/Bar";
import Reveal from "react-reveal/Reveal";
import VisibilitySensor from 'react-visibility-sensor';
import Graph3 from "@/Components/Graph3";
import Graph4 from "@/Components/Front/Graph4";
import GraphColor from "@/Components/Front/GraphColor";
import GraphColor2 from "@/Components/Front/GraphColor2";

export default function Index(props) {

    const [lang, setLang] = useLang(props.locale);


    const textProps = {
        lang: lang, language: props.language,
    };


    const onSectionActive = (isVisible) => {
        console.log(isVisible)
    }

    return (<>
        <Header textProps={textProps} locale={lang} language={props.language} setLang={setLang}/>
        <section className="hero">
            <Ratio ratio={1.29 / 1} className={"rive-container"} style={{display: "flex", alignItems: 'center'}}>
                <Rive src="assets/hero-flow.riv"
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
                        <Fade>

                            <Text {...textProps} str={"hero-text"}/>
                        </Fade>
                    </h3>
                    <div className="hero-action">
                        <Fade>
                            <button className={"btn"} role={"button"}>
                                <Text {...textProps} str={"hero-action"}/></button>
                        </Fade>


                    </div>
                </div>

            </div>
            <div className={"graph2-container"}>

                <Graph2/>
            </div>
        </section>

        <section id="what-we-do">


            <div className={"graph4-container"}>

                <Graph4/>
            </div>


            <div className={'section-background'}>
                {/*<DarkPlanet/>*/}
                <img src={DarkPlanet} alt=""/>
            </div>
            <div className={"in-frame-inner"}>

                <Fade bottom opposite className={'top'}>
                    <div className={"what-we-do"}>
                        <h1><Text {...textProps} str={'what-we-do'}/></h1>
                        <p><Text {...textProps} str={'what-we-do-text'}/></p>
                    </div>
                </Fade>
                <div className="dot"><span></span></div>

                <div className={"rwd"}>
                    <h1><Text {...textProps} str={"real-word-data"}/></h1>
                    <p>
                        <Text {...textProps} str={"real-word-data-text"}/>
                    </p>
                </div>

                <div className={"step-1-container"}>
                    <Zoom>
                        <Step1/>
                    </Zoom>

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

                <section id={"processing"}>
                    <div className={"graph-container"}>
                        <Graph5/>
                    </div>

                    <div className={"middle processing"}>


                        <div className={"available-data"}>
                            <div className={"step2-container"}>
                                <Zoom>
                                    <Step2/>
                                </Zoom>
                            </div>
                            <h1><Text {...textProps} str={"processing"}/></h1>
                            <p>
                                <Text {...textProps} str={"processing-text"}/>
                            </p>

                        </div>
                        <div className={"data-generation"}>
                            <h1></h1>
                            <p>

                            </p>
                        </div>
                    </div>
                    <div className={"step-3-container"}>
                        <Zoom>
                            <Step3/>
                        </Zoom>

                    </div>
                    <div className={"real-world-evidence-container"}>
                        <div className={"filler"}></div>
                        <div className={"rwe-graph"}>

                            <GraphColor line={2}/>

                        </div>
                        <div className={"real-world-evidence-info"}
                        >

                            <h1>
                                <span>
                                <Text {...textProps} str={"real"}/>
                                </span>
                                <span>
                                <Text {...textProps} str={"world"}/>
                                </span>
                                <span>
                                <Text {...textProps} str={"evidence"}/>
                                </span>
                            </h1>
                            <p>
                                <Text {...textProps} str={"real-word-evidence-text"}/>

                            </p>


                        </div>

                    </div>
                    <div class={"impact-header"}>
                        <h1><Text {...textProps} str={"impact-part"}/> <span><Text {...textProps} str={"rwe"}/>  </span>
                            <Text {...textProps} str={"in-the-health-ecosystem"}/>
                        </h1>
                    </div>
                </section>



            </div>
        </section>



        <section id="impact" className={"ba"}>
            <div className={"in-frame-inner"}>

                <DemoCreateEls textProps={textProps}/>
            </div>

        </section>

        <VisibilitySensor partialVisibility={true}>
            {({isVisible}) =>

                <section id={"services"} className={isVisible ? "active " : ""}>

                    <div className={'in-frame-inner'}>
                        <div className={"graph3-container"}>

                            <Graph3/>
                        </div>
                        <div className="services-header">
                            <div className={"dot-services"}><span className={"serv-target"}>
                         <Circle/>
                    </span></div>
                            <h1><Text {...textProps} str={"services"}/></h1>
                            <Bar/>
                        </div>

                        <div className={"services-container"}>
                            <article className={"service-card"}>
                                <div className={"services-header"}>
                                    <div className={"services-icon"}>
                                        <LineaGraph/>
                                    </div>
                                    <h1><Text {...textProps} str={'services-data-generation'}/></h1>
                                </div>
                                <div className="services-content">
                                    <p>
                                        <Text {...textProps} str={'services-data-generation-text'}/>
                                    </p>

                                </div>
                                <div className={"services-footer"}>
                                    footer
                                </div>


                            </article>
                            <article className={"service-card"}>
                                <div className={"services-header"}>
                                    <div className={"services-icon"}>
                                        <LineaData/>
                                    </div>
                                    <h1><Text {...textProps} str={'services-data-analysis'}/></h1>
                                </div>
                                <div className="services-content">
                                    <p>
                                        <Text {...textProps} str={'services-data-analysis-text'}/>
                                    </p>

                                </div>
                                <div className={"services-footer"}>
                                    footer
                                </div>


                            </article>

                            <article className={"service-card"}>
                                <div className={"services-header"}>
                                    <div className={"services-icon"}>
                                        <LineaDb/>
                                    </div>
                                    <h1><Text {...textProps} str={'services-database-analysis'}/></h1>
                                </div>
                                <div className="services-content">
                                    <p>
                                        <Text {...textProps} str={'services-database-analysis-text'}/>
                                    </p>

                                </div>
                                <div className={"services-footer"}>
                                    footer
                                </div>


                            </article>
                        </div>


                        {/*<LineaGraph/>*/}
                        {/*<LineaData/>*/}
                        {/*<LineaDb/>*/}
                    </div>
                </section>
            }
        </VisibilitySensor>
        {/*<VisibilitySensor>*/}
        {/*    {({isVisible}) =>*/}

        {/*        <section id="team">*/}

        {/*            <div className={'in-frame-inner'}>*/}

        {/*                team*/}


        {/*            </div>*/}
        {/*        </section>*/}
        {/*    }*/}
        {/*</VisibilitySensor>*/}
        {/*<Footer/>*/}
    </>);
}
