import React, {useEffect, useRef} from 'react';
import {Link, Head} from '@inertiajs/inertia-react';
import 'swiper/css';
import Member1 from '@/Components/Front/PNGS/member-1.jpg';

import Header from '@/Components/Front/Header';
import useLang from '@/Hooks/useLang';
import Text from '@/Components/Front/Text';
import Graph5 from "@/Components/Front/Graphs/Graph5";
import Rive, {Alignment, Fit, Layout} from 'rive-react'
import DemoCreateEls from "@/Components/Front/DemoCreateEls";
import Ratio from "@/Plugins/Ratio";
import Graph2 from "@/Components/Front/Graphs/Graph2";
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
import VisibilitySensor from 'react-visibility-sensor';
import Graph3 from "@/Components/Front/Graphs/Graph3";
import Graph4 from "@/Components/Front/Graphs/Graph4";
import GraphColor from "@/Components/Front/Graphs/GraphColor";

import {Swiper, SwiperSlide} from "swiper/react";
import LineaPublication from "@/Components/Front/SVGS/LineaPublication";

import TeamFlat from "@/Components/Front/SVGS/TeamFlat";

import ArrowDown from "@/Components/Front/SVGS/ArrowDown";
import ScrollToTop from "react-scroll-to-top";
import {Link as ScrollLink} from "react-scroll";

export default function Index(props) {

    const [lang, setLang] = useLang(props.locale);
    const [activeItem, setActiveItem] = React.useState("index");
    const wwdRef = useRef(null);
    const impactRef = useRef(null);
    const servicesRef = useRef(null);
    const teamRef = useRef(null);


    const textProps = {
        lang: lang, language: props.language,
    };



    return (<>
        {/*<Head>*/}
        {/*    <title>Datatherapy</title>*/}
        {/*</Head>*/}
        <ScrollToTop smooth component={<ArrowDown/>} style={{

            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            background: "#331083",
            borderRadius: '100%',
            transform: "rotate(180deg)",
            boxShadow: "0px 0px 0px #000",
            width: "3.75rem",
            height: "3.75rem",
        }}/>

        {/*<div className={"down-arrow"}>*/}
        {/*    <span>*/}
        {/*        <ArrowDown/>*/}

        {/*    </span>*/}
        {/*</div>*/}
        <Header textProps={textProps} locale={lang} language={props.language} setLang={setLang}
                activeItem={'index'}/>
        <section className="hero">
            <Ratio ratio={1.29 / 1} className={"rive-container"} style={{display: "flex", alignItems: 'center'}}>
                <Rive src="assets/hero-flow.riv"
                      layout={new Layout({fit: Fit.Fill, alignment: Alignment.TopCenter})}
                />

            </Ratio>
            <div className="in-frame">

                <div className={"hero-content"}>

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
                        <ScrollLink to={"what-we-do"} spy smooth>
                            <button className={"btn"} href="/testpage" role={"button"}>
                                <Text {...textProps} str={"hero-action"}/></button>
                        </ScrollLink>

                        </Fade>


                    </div>
                </div>

            </div>
            <div className={"graph2-container"}>

                <Graph2/>
            </div>
        </section>

        <section id="what-we-do" ref={wwdRef}>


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

                <Fade offset={'50vh'} opposite >
                <div className="dot"><span></span></div>
                </Fade>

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

            </div>
        </section>
        <section id={"processing"}>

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
                    <Link href={"services-registry-program-design"}>

                        <div className={"dt-button pink"}>

                            <span>
                            <Text {...textProps} str={"ver-mas"}/>
                            </span>
                        </div>

                    </Link>
                </div>
            </div>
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
            <div className={"impact-header"}>
                <h1><Text {...textProps} str={"impact-part"}/> <span><Text {...textProps} str={"rwe"}/>  </span>
                    <Text {...textProps} str={"in-the-health-ecosystem"}/>
                </h1>
            </div>
        </section>


        <section id="impact" className={"ba"} ref={impactRef}>
            <div className={"in-frame-inner"}>

                <DemoCreateEls textProps={textProps}/>
            </div>

        </section>

        <VisibilitySensor partialVisibility={true} offset={{top: 500}}>
            {({isVisible}) =>

                <section id={"services"} className={isVisible ? "active " : ""} ref={servicesRef}>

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
                            <Link href={"services-generation"}  className={"service-card"}>
                            <article>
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
                                    {/*footer*/}
                                </div>


                            </article>
                            </Link>
                            <Link href={"services-available"}  className={"service-card"}>
                            <article className={""}>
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
                                    {/*footer*/}
                                </div>


                            </article>
                            </Link>
                            <Link href={"services-database"}  className={"service-card"}>

                            <article className={""}>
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
                                    {/*footer*/}
                                </div>


                            </article>
                            </Link>
                        </div>


                    </div>
                </section>
            }
        </VisibilitySensor>
        <VisibilitySensor partialVisibility={true} offset={{top: 500}}>
            {({isVisible}) =>

                <section id="team" ref={teamRef} className={isVisible ? "active" : ""}>

                    <div className={'in-frame-inner'}>

                        <div className={"team-header"}>
                            <h1><Text {...textProps} str={'team-title'}/></h1>
                            <p><Text {...textProps} str={'team-text'}/></p>
                        </div>

                        <div className={"team-members"}>
                            <div className={"background-arrows"}>

                                <div className={isVisible ? "team-down active" : "team-down  "}>
                                    <TeamFlat/>
                                </div>
                                <div className={isVisible ? "team-up active" : "team-up "}>
                                    <TeamFlat/>
                                </div>
                            </div>
                            <div className={"member"}>
                                <figure>
                                    <img src={Member1} alt={"member-1"}/>
                                </figure>
                                <div className={"member-info"}>
                                    <p><Text {...textProps} str={'team-member-1-text'}/></p>

                                    <h2><Text {...textProps} str={'team-member-1-name'}/></h2>
                                    <h3><Text {...textProps} str={'team-member-1-position'}/></h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            }
        </VisibilitySensor>

        <section id={"publications"}>
            <div className={"in-frame-inner"}>

                <h1><Text {...textProps} str={"publications"}/></h1>
                <div className={"color-bar"}>
                    <Bar/>

                </div>
                <Swiper
                    spaceBetween={50}
                    slidesPerView={"auto"}
                    onSlideChange={() => console.log('slide change')}
                    onSwiper={(swiper) => console.log(swiper)}
                >
                    {props.publications.map((i, index) => {
                        return (
                            <SwiperSlide key={"slide-publication-" + index}>
                                <article className="publication">

                                    <div className={"publication-header"}>
                                        <LineaPublication/>
                                        { lang==="es" ?
                                            <h1>{i.title}</h1>

                                            :

                                            <h1>{i.title_en}</h1>
                                        }

                                    </div>
                                    <div className={"publication-content"}>
                                        {i.authors !== '' && (<div className={"publication-info"}>
                                            <div className="label"><Text {...textProps} str={"authors"}/>:</div>
                                            {i.authors} </div>)}
                                        {i.journal !== '' && (<div className={"publication-info"}>
                                            <div className="label"><Text {...textProps} str={"journal"}/>:</div>
                                            {i.journal} </div>)}
                                        {i.year !== '' && (<div className={"publication-info"}>
                                            <div className="label"><Text {...textProps} str={"year"}/>:</div>
                                            {i.year} </div>)}
                                        {i.doi !== '' && (<div className={"publication-info"}>
                                            <div className="label"><Text {...textProps} str={"doi"}/>:</div>
                                            {i.doi} </div>)}


                                    </div>
                                    <div className={"publication-footer"}>
                                        <br/>
                                        {i.url !== "http://" && i.url !== "" ?
                                        <Link target={"_blank"} href={i.url}>
                                            <div className={"dt-button "}>
                                                 <span>
                                                    <Text {...textProps} str={"ver-mas"}/>
                                                 </span>
                                            </div>
                                        </Link>
                                            : <></>}

                                    </div>
                                </article>

                            </SwiperSlide>)
                    })}
                    <SwiperSlide key={"slide-publication-last"}></SwiperSlide>


                </Swiper>
            </div>
        </section>
        <Footer textProps={textProps}/>
    </>);
}
