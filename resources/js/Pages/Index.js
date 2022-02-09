import React from 'react';
import { Link, Head } from '@inertiajs/inertia-react';
import Header from '@/Components/Front/Header';


export default function Index(props) {
    return (
        <>
            <Header locale={props.locale} language={props.language}/>
            <section className="hero">
                <div className="in-frame">{props.language.lang }</div>
            </section>
        </>
    );
}
