import React, {useEffect, useState} from 'react';
import ReactConnectElements from "@/Plugins/ConnectNodes";

import {ComparisonSlider} from "react-comparison-slider";
import SliderBnA from "@/Plugins/BA/SliderBnA";

const DemoCreateEls = () => {

    const [toggle, setToggle] = useState(false);
    const [, updateState] = useState();

    const [inc, setInc] = useState(0);
    const [off, setOff] = useState(true);


    useEffect(() => {
        setOff(false);
        setTimeout(() => {
            setOff(true);
        }, 0);
    }, [inc]);


    return (
        <div className="container">
            <div
                onClick={() => {
                    setToggle(!toggle);

                    setInc(inc + 10);
                }}
            >
                bla
            </div>
            <div className="elements">
                <div className="roe">

                    <div className="element element0">2</div>
                    <div
                        className={toggle ? 'element element1' : 'element element1 '}
                        // style={{transform: 'translateX(' + (inc * 1.5) + 'px)'}}
                    >
                        1
                    </div>
                    <div className="element element2">2</div>
                </div>
            </div>
            <div className="space"></div>

            <div className="elements">

                <div className={"compare-compo"}>

                    <SliderBnA after={"https://sliderbna.netlify.app/static/media/after.b558ad0f.jpeg"}
                               showWidth={true}
                               before={"https://sliderbna.netlify.app/static/media/before.a75d1384.jpeg"}
                               onChange={(e) => {
                                   console.log(e, "compo");
                                   setInc(500/100 *e -5)
                               }}
                    />
                    {/*<ComparisonSlider*/}

                    {/*    defaultValue={50}*/}
                    {/*    value ={50}*/}
                    {/*    itemOne={<div className="bg-red-200"></div>}*/}
                    {/*    itemTwo={<div className="bg-blue-200"></div>}*/}
                    {/*    aspectRatio={11 / 9}*/}
                    {/*    orientation="horizontal"*/}
                    {/*    onValueChange={()=>{*/}
                    {/*        console.log('value change')*/}
                    {/*    }}*/}
                    {/*    onChange={() => {*/}
                    {/*        console.log(123);*/}
                    {/*    }}*/}
                    {/*/>*/}
                </div>
                <div className="roe">

                    <div
                        className="element element3"
                        style={{transform: 'translateX(' + inc + 'px)'}}
                    >
                        2
                    </div>
                </div>
            </div>
            <div className="space space2"></div>

            <div className="elements">
                <div className="roe">

                    <div className="element element11">2</div>
                    <div className="element element6">2</div>
                    <div className="element element5">2</div>
                    <div className="element element7">2</div>


                </div>
            </div>
            {/*{off ? (*/}
            <ReactConnectElements
                off={off}
                selector=".elements"
                strokeWidth={off ? 2 : 2}
                color="#fff"
                overlay={toggle ? 11 : 10}
                elements={[
                    {from: '.element1', to: '.element3'},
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
