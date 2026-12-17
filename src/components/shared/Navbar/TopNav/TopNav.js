import React from 'react'
import './topNav.scss'
import './Megamenus/megamenus.scss'
import { MainData } from './data'
import {Link} from 'react-router-dom';
import { FormattedMessage } from "react-intl";
import { MdKeyboardArrowDown} from 'react-icons/md'
import { AiFillQuestionCircle, AiOutlineMobile } from 'react-icons/ai'
import SelectLanguage from '../../SelectLanguage/SelectLanguage';
import './language.scss'

const TopNav = (props) => {
    return (
        <div className='top-nav'>
            <div className='nav-links'>
                {MainData.map((props) => {
                    return(
                        <div className={ `nav-link ${props.cls}`}>
                            <Link to={props.to} className='inner-nav-link'>
                                {props.link}
                                {props.megamenu ? <MdKeyboardArrowDown className='arrow1'/> : null }
                            </Link>
                            {props.megamenu}
                        </div>
                    )
                })}

            </div> 

            <div className="right-top-nav">
                <Link to='/'>
                    <AiFillQuestionCircle />
                    <FormattedMessage id='help' defaultMessage='Help' />
                </Link>
                <span className='line'>|</span>
                <Link to='/' className='link2'>
                    <AiOutlineMobile />
                    <FormattedMessage id='apps' defaultMessage='Apps' />
                </Link>
                <span className='line'>|</span>
                <SelectLanguage
                    setLanguage={props.setLanguage}
                    language={props.language}
                />
            </div>
        </div>
    )
}

export default TopNav