import React, {useEffect, useState} from 'react';
import ReactConnectElements from "@/Plugins/ConnectNodes";

import {ComparisonSlider} from "react-comparison-slider";
import SliderBnA from "@/Plugins/BA/SliderBnA";
import gsap from "gsap";
import ParallaxBA from "@/Components/Front/ParallaxBA";
import ParallaxBAB from "@/Components/Front/ParallaxBAB";


const DemoCreateEls = () => {

    const [toggle, setToggle] = useState(false);
    const [, updateState] = useState();
    const [value, setValue] = useState(35);
    const [inc, setInc] = useState(0);
    const [off, setOff] = useState(true);
    const [loaded, setLoaded] = useState(false);
    const [animations, setAnimations] = useState(null);

    useEffect(() => {
        // console.log(animations, "animations in useEffect");
        console.log(inc, "inc in useEffect");
        setOff(false);
        setTimeout(() => {
            setOff(true);
        }, 0);
    }, [inc, animations]);


    useEffect(() => {
        console.log(value, "value in useEffect");
        setLoaded(true);
        const inframe = document.querySelectorAll(".roe");

        const width = inframe[0].offsetWidth;
        console.log(width, "WIDTH");
        setInc((width / 100 * value) )
    }, [value])

    useEffect(() => {
            if (loaded) {
                gsap.timeline({
                        defaults: {duration: 1},
                        scrollTrigger: {
                            trigger: "#path1",
                            // markers: {startColor: "white", endColor: "white"},
                            scrub: true,
                            start: "top center",
                            end: "bottom center",
                            onUpdate: self => {
                                setAnimations({index: 0, progress: self.progress.toFixed(3), direction: self.direction})

                                // const anims = [...animations];
                                // var index = anims.findIndex(x => x.index === 0);
                                // if (index !== -1) {
                                //     anims[index].progress = self.progress.toFixed(3);
                                // } else {
                                //     anims.push({index: 0, progress: self.progress.toFixed(3)});
                                // }
                                // setAnimations(anims);
                            },


                        }

                    }
                )
                gsap.timeline({
                    defaults: {duration: 1},
                    scrollTrigger: {
                        trigger: "#path2",
                        // markers: {startColor: "white", endColor: "white"},
                        scrub: true,
                        start: "top center",
                        end: "bottom center",
                        onUpdate: self => {
                           setAnimations({index: 1, progress: self.progress.toFixed(3), direction: self.direction})

                            //
                            // const anims = [...animations];
                            // var index = anims.findIndex(x => x.index === 1);
                            // if (index !== -1) {
                            //     anims[index].progress = self.progress.toFixed(3);
                            // } else {
                            //     anims.push({index: 1, progress: self.progress.toFixed(3)});
                            // }
                            // setAnimations(anims);
                        },


                    }

                })

                gsap.timeline({
                        defaults: {duration: 1},
                        scrollTrigger: {
                            trigger: "#path3",
                            // markers: {startColor: "white", endColor: "white"},
                            scrub: true,
                            start: "top center",
                            end: "bottom center",
                            onUpdate: self => {
                                setAnimations({index: 2, progress: self.progress.toFixed(3), direction: self.direction})

                                // const anims = [...animations];
                                // var index = anims.findIndex(x => x.index === 2);
                                // if (index !== -1) {
                                //     anims[index].progress = self.progress.toFixed(3);
                                // } else {
                                //     anims.push({index: 2, progress: self.progress.toFixed(3)});
                                // }
                                // setAnimations(anims);
                            },


                        }

                    }
                )
            }
        }, [loaded]
    )
    return (
        <div className="container-el">
            {/*<div*/}
            {/*    onClick={() => {*/}
            {/*        setToggle(!toggle);*/}

            {/*        setInc(inc + 10);*/}
            {/*    }}*/}
            {/*>*/}
            {/*    bla*/}
            {/*</div>*/}
            <div className="elements">
                <div className={"compare-compo"}>
                    <ComparisonSlider
                        value={value}
                        onValueChange={setValue}
                        itemOne={
                            <ParallaxBAB/>
                        }
                        itemTwo={
                            <ParallaxBA/>
                        }

                        handleAfter={<div className=" w-1 bottom-0 h-full"/>}
                        handleBefore={<div className=" w-1 bottom-0 h-full"/>}
                        aspectRatio={1.5 / 1}
                        onlyHandleDraggable={true}
                        handle={(props) => {
                            return (
                                <div
                                    onDoubleClick={() => {
                                        setValue(50);
                                    }}
                                    className="target-handler bg-white text-white h-20 w-20 rounded-full flex items-center justify-center"
                                >
                                    x
                                </div>
                            );
                        }}
                    />
                    {/*<SliderBnA*/}
                    {/*    defaultValue={30}*/}
                    {/*    after={"https://via.placeholder.com/1200x700.png"}*/}
                    {/*           showWidth={true}*/}
                    {/*           before={"https://via.placeholder.com/1200x700.png"}*/}
                    {/*           onChange={(e) => {*/}
                    {/*               // console.log(e, "compo");*/}

                    {/*               const inframe = document.querySelectorAll(".in-frame");*/}
                    {/*               console.log(inframe)*/}
                    {/*               const width = inframe[0].offsetWidth;*/}
                    {/*               setInc(width / 100 * e - 5)*/}
                    {/*           }}*/}
                    {/*           onLoadedAfter={() => {*/}
                    {/*               // console.log("loaded after");*/}
                    {/*               setLoaded(true)*/}
                    {/*               const inframe = document.querySelectorAll(".in-frame");*/}
                    {/*               console.log(inframe)*/}
                    {/*               const width = inframe[0].offsetWidth;*/}
                    {/*               setInc(width / 100 * 30 - 5)*/}

                    {/*           }}*/}
                    {/*/>*/}

                </div>
                <div className="roe">

                    <div className="element element0"></div>
                    <div
                        className={toggle ? 'element element1' : 'element element1 '}
                        // style={{transform: 'translateX(' + (inc * 1.5) + 'px)'}}
                    >

                    </div>
                    <div className="element element2"></div>
                </div>
            </div>
            <div className="space"></div>

            <div className="elements">


                <div className="roe">

                    <div
                        className="element element3"
                        style={{transform: 'translateX(' + inc + 'px)'}}
                    />
                </div>
            </div>
            <div className="space space2"></div>

            <div className="elements">
                <div className="roe">

                    <div className="element element11"></div>
                    <div className="element element6"></div>
                    <div className="element element5"></div>
                    <div className="element element7"></div>


                </div>
            </div>
            {/*{off ? (*/}
            <ReactConnectElements
                off={off}
                selector=".elements"
                strokeWidth={off ? 2 : 2}
                color="#fff"
                overlay={toggle ? 1 : 1}
                animations={animations}

                elements={[

                    {from: '.element1', to: '.target-handler'},
                    {from: '.target-handler', to: '.element3'},
                    {from: '.element3', to: '.element6'},
                ]}
            />
            {/*) : (*/}
            {/*    ''*/}
            {/*)}*/}
        </div>
    )
}

export default DemoCreateEls;
