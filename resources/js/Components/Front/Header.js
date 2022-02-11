import React from 'react';
import logo from '../../../../resources/assets/Logo.png';
import Text from "@/Components/Front/Text";
import * as helpers from '@/Helpers';
import axios from "axios";
import {Link} from "@inertiajs/inertia-react";
import Toggle from "@/Components/Front/Toggle";

export default function Header({textProps, locale, language, setLang}) {


    const handleLangChange = () => {
        console.log('click');

        const headers = new Headers({
            'Content-Type': 'x-www-form-urlencoded',
            'X-CSRF-TOKEN': helpers.getCookie("XSRF-TOKEN"),
        });

        console.log(helpers.getCookie("XSRF-TOKEN"))

        var requestOptions = {
            method: "POST",
            headers,
            credentials: 'include',

        };


        axios(route('lang.switch', {lang: locale === 'en' ? 'es' : 'en'}), requestOptions)
            .then(result => {
                console.log(result.data.success);

                setLang(result.data.lang);

            }).catch((e) => {
            console.log(e)
        })

    };

    return (
        <header>

            <div className="in-frame">

                <div className="logo"><img src={logo} alt="logo"/></div>

                <ul>
                    <li>
                        {/*<Link   href={route('home')}>*/}
                        {/*    <Text {...textProps} text="home" />*/}
                        {/*</Link>*/}
                    </li>
                </ul>

                <nav>{language.menu}</nav>
                <Toggle handleLangChange={handleLangChange}/>
                {/*<div onClick={handleLangChange}><Text {...textProps} str={'lang'}/></div>*/}


            </div>
        </header>
    );
}
