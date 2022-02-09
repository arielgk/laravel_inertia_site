import React from 'react';
import logo from '../../../../resources/assets/Logo.png';
import {Link} from "@inertiajs/inertia-react";
// import {Ziggy} from "@/ziggy";
// import route from "ziggy-js";

export default function Header({locale, language }) {

    // console.log(locale);
    return (
        <header>

            <div className="in-frame">

                <div className="logo"><img src={logo} alt="logo"/></div>
                <nav>{language.menu}</nav>


                <Link href={route('lang.switch', locale === 'en' ? 'es' : 'en')}
                      className="text-sm text-gray-700 underline">
                    { locale === 'en' ? 'Spanish' : 'English' }
                </Link>

            </div>
        </header>
    );
}
