import React, {useState} from 'react'
import {Link} from 'react-router-dom'
import { FormattedMessage } from "react-intl";

import { FaUsers } from 'react-icons/fa'
import { CgClose } from 'react-icons/cg'
import { MdBusinessCenter, MdKeyboardArrowDown } from 'react-icons/md'
import { BiSliderAlt, BiCategoryAlt } from 'react-icons/bi'
import { RiPriceTag3Line } from 'react-icons/ri'

import { ResourcesData, AboutData, FeaturesData } from '../../Navbar/data';
import { AiOutlineInfoCircle } from 'react-icons/ai';

const Sidebar = (props) => {    

    const [list,showList] = useState(false);
    const [list2,showList2] = useState(false);
    const [list3,showList3] = useState(false);
    function show(){
        showList(!list);
    }
    function show2(){
        showList2(!list2);
    }
    function show3(){
        showList3(!list3);
    }

    return (
        <div className='mobile-sidebar'>
             <div className='sidebar-logo-row'>
                <Link to='/'>
                    <div className='mobile-logo-container'></div>
                    <h6>HostDesign</h6>
                </Link>
                <button onClick={props.click}><CgClose/> </button>
            </div>

            <div className='mobile-sidebar-links'>

                <div className='sidebar-dropdown'>
                    <div className='nav-sidebar-link' onClick={show}>
                        <Link to='/' className='nav-anchor'>
                            <BiSliderAlt />
                            <FormattedMessage id='features' defaultMessage='Features' />
                        </Link>
                        <div className='dropdown-arrow'>
                            <MdKeyboardArrowDown/> 
                        </div>
                    </div>
                    {list===true && 
                        <div className="mobile-dopdown">
                            <div className="inner-links">
                                {FeaturesData.map((props) => {
                                    return(
                                            <Link to={props.to}>{props.link}</Link>     
                                    )
                                })}
                            </div>
                        </div>
                    } 
                </div>

                <div className='nav-sidebar-link'>
                    <Link to='/' className='nav-anchor'>
                        <RiPriceTag3Line />
                        <FormattedMessage id='pricing' defaultMessage='Pricing' />
                    </Link>
                </div>
                <div className='nav-sidebar-link'>
                    <Link to='/' className='nav-anchor'>
                        <MdBusinessCenter />
                        <FormattedMessage id='enterprise' defaultMessage='Enterprise' />
                    </Link>
                </div>

                <div className='sidebar-dropdown'>
                    <div className='nav-sidebar-link' onClick={show3}>
                        <Link to='/' className='nav-anchor'>
                            <AiOutlineInfoCircle />
                            <FormattedMessage id='about' defaultMessage='About' />
                        </Link>
                        <div className='dropdown-arrow'>
                            <MdKeyboardArrowDown/> 
                        </div>
                    </div>
                    {list3===true && 
                        <div className="mobile-dopdown">
                            <div className="inner-links">
                                {AboutData.map((props) => {
                                    return(
                                            <Link to={props.to}>{props.link}</Link>     
                                    )
                                })}
                            </div>
                        </div>
                    }
                </div>

                <div className='sidebar-dropdown'>
                    <div className='nav-sidebar-link' onClick={show2}>
                        <Link to='/' className='nav-anchor'>
                            <BiCategoryAlt />
                            <FormattedMessage id='resources' defaultMessage='Resources' />
                        </Link>
                        <div className='dropdown-arrow'>
                            <MdKeyboardArrowDown/> 
                        </div>
                    </div>
                    {list2===true &&
                         <div className="mobile-dopdown">
                            <div className="inner-links">
                                {ResourcesData.map((props) => {
                                    return(
                                            <Link to={props.to}>{props.link}</Link>     
                                    )
                                })}
                            </div>
                        </div>
                    }
                </div>
                <div className='nav-sidebar-link'>
                    <Link to='/' className='nav-anchor'>
                        <FaUsers />
                        <FormattedMessage id='community' defaultMessage='Community' />
                    </Link>
                </div>
            </div>

            <div className='sidebar-auth'>
                <Link to='/Login' className='link1'>
                    <FormattedMessage id='log-in' defaultMessage='Log In' />
                </Link>
                <Link to='/Signup' className='link2'>
                    <FormattedMessage id='sign-up' defaultMessage='Sign Up' />
                </Link>
            </div>

            <div className='space'></div>
        </div>
    )
}

export default Sidebar
