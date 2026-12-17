import React, {useState, useEffect} from 'react';
import {Link} from 'react-router-dom';
import clsx from "clsx";
import { FormattedMessage } from "react-intl";
import { BsTriangleFill } from 'react-icons/bs'
import { MdKeyboardArrowDown} from 'react-icons/md'
import './navbar.scss'
import BottomNav from './BottomNav/BottomNav';
import TopNav from './TopNav/TopNav'

const Navbar = (props) => {  

    const [isSticky, setIsSticky] = useState(false);
   
    useEffect(() => {
    const nav = document.querySelector(".navbar");
    const navHeight = nav.scrollHeight;

    const handleScroll = () => {
      const scrollHeight = window.pageYOffset;
      setIsSticky(scrollHeight > 20 ? true : false);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div id="navbar" className={clsx(`navbar ${props.styles}`, isSticky ? "nav__sticky" : "")} >

            <TopNav />
            <BottomNav />            
            {/* <MobileNav /> */}
            
        </div>
    )
}

export default Navbar