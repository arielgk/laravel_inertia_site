import React from 'react';
import logo from '../../../../resources/assets/Logo.png';
import Text from "@/Components/Front/Text";
import * as helpers from '@/Helpers';
import axios from "axios";
import {Link} from "@inertiajs/inertia-react";
import Toggle from "@/Components/Front/Toggle";
import Hamburguer from "@/Components/Front/SVGS/hamburguer";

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
                <nav>
                    <ul>
                        <li>
                            <a href="#what-we-do">

                                <Text {...textProps} str={"what-we-do"}/>
                            </a>
                        </li>

                        <li>
                            <a href="#impact">

                                <Text {...textProps} str={"impact"}/>
                            </a>
                        </li>
                        <li>
                            <a href="#services">

                                <Text {...textProps} str={"services"}/>
                            </a>
                        </li>
                        <li>
                            <a href="#team">

                                <Text {...textProps} str={"team"}/>
                            </a>
                        </li>
                        <li>
                            <a href="#what">

                                <Text {...textProps} str={"publications"}/>
                            </a>
                        </li>
                        <li>
                            <Toggle handleLangChange={handleLangChange}/>

                        </li>
                        <li>
                         <Hamburguer />

                        </li>
                    </ul>

                </nav>


                {/*<div onClick={handleLangChange}><Text {...textProps} str={'lang'}/></div>*/}


            </div>
        </header>
    );
}
