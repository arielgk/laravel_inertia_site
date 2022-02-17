import React, {useState} from 'react'
import AppLayout from '@/Layouts/AppLayout'
import useLang from "@/Hooks/useLang";
import Text from "@/Components/Front/Text";
import DataScience from "@/Components/Front/SVGS/Services/DataScience";
import {Link} from "@inertiajs/inertia-react";
import ChevronRight from "@/Components/Front/SVGS/ChevronRight";

export default function ServicesDataScience(props) {

    const [lang, setLang] = useLang(props.locale);

    const [cards, setCards] = useState([
        {id: 1},
        {id: 2},
        {id: 3},
        {id: 4},
        {id: 5},
        {id: 6},


    ])
    const textProps = {
        lang: lang, language: props.language,
    };


    return (
        <AppLayout {...props}>
            <section id="data-sicence" className={"services-page"}>>
                <div className={"back-arrow"}>

                </div>
                <div className="in-frame-inner">

                    <div className={"section-background"}>

                        <DataScience/>
                    </div>

                    <div className={"section-title"}>

                        <h1>
                            <span><Text {...textProps} str={"science-title-1"}/></span>
                            <span><Text {...textProps} str={"science-title-2"}/></span>
                        </h1>
                        <p>
                            <Text {...textProps} str={"science-text"}/>
                        </p>

                    </div>

                    <div className={"cards-container"}>

                        {cards.map((i) => {
                            return (
                                <article key={"card-" + i.id}>
                                    <div className={"el-count"}>{i.id}</div>

                                    <h1>
                                        <Text {...textProps} str={"science-card-" + i.id + "-title"}/>

                                    </h1>
                                    <p>
                                        <Text {...textProps} str={"science-card-" + i.id + "-text"}/>
                                    </p>

                                </article>
                            )


                        })}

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
