import React, {useEffect} from 'react';
import logo from '../../../../resources/assets/Logo@2x.png';
import Text from "@/Components/Front/Text";
import * as helpers from '@/Helpers';
import axios from "axios";
import {Link} from "@inertiajs/inertia-react";
import Toggle from "@/Components/Front/Toggle";
import Hamburguer from "@/Components/Front/SVGS/hamburguer";
import Menu from "@/Components/Front/Menu";
import Logo from "@/Components/Front/SVGS/Logo";

export default function Header({textProps, locale, language, setLang, activeItem}) {


    const [menuOpen, setMenuOpen] = React.useState(false);


    const [active, setActive] = React.useState("services-database");
    const handleLangChange = () => {

        const headers = new Headers({
            'Content-Type': 'x-www-form-urlencoded',
            'X-CSRF-TOKEN': helpers.getCookie("XSRF-TOKEN"),
        });


        var requestOptions = {
            method: "POST",
            headers,
            credentials: 'include',

        };


        axios(route('lang.switch', {lang: locale === 'en' ? 'es' : 'en'}), requestOptions)
            .then(result => {
                console.log(result.data.success);
                console.log(result.data.lang)
                setLang(result.data.lang);

            }).catch((e) => {
            console.log(e)
        })

    };
    useEffect(() => {
        setActive(activeItem);
    }, [activeItem])
    return (
        <header>
            <Menu textProps={textProps} active={active} open={menuOpen} setMenuOpen={setMenuOpen}/>
            <div className="in-frame">
                <Link href={"/"}>
                    <div className="logo">
                        <Logo/>
                        {/*<img src={logo} alt="logo"/>*/}
                    </div>
                </Link>
                <nav>
                    <ul>
                        <li className={activeItem === "wwd" ? " active item" : 'item'}>
                            <Link href="/#what-we-do">

                                <Text {...textProps} str={"what-we-do"}/>
                            </Link>
                        </li>

                        <li className={activeItem === "impact" ? " active item" : 'item'}>
                            <Link href="/#impact">

                                <Text {...textProps} str={"impact"}/>
                            </Link>
                        </li>
                        <li className={activeItem === "services" ? " active item" : 'item'}>
                            <Link href="/#services">

                                <Text {...textProps} str={"services"}/>
                            </Link>
                        </li>
                        <li className={activeItem === "team" ? " active item" : 'item'}>
                            <Link href="/#team">

                                <Text {...textProps} str={"team"}/>
                            </Link>
                        </li>
                        <li className={activeItem === "publications" ? " active item" : 'item'}>
                            <Link href="/#publications">

                                <Text {...textProps} str={"publications"}/>
                            </Link>
                        </li>
                        <li>
                            <Toggle lang={locale}handleLangChange={handleLangChange}/>

                        </li>
                        <li>
                            <Hamburguer onClick={() => {
                                setMenuOpen(true)
                            }}/>

                        </li>
                    </ul>

                </nav>


                {/*<div onClick={handleLangChange}><Text {...textProps} str={'lang'}/></div>*/}


            </div>
        </header>
    );
}
