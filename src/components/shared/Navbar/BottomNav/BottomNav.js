import React from 'react'
import './bottomNav.scss'
import './Megamenus/megamenus.scss'
import { Link } from 'react-router-dom'
import { FiMenu } from 'react-icons/fi'
import { MdKeyboardArrowDown} from 'react-icons/md'
import { FormattedMessage } from 'react-intl'
import { BiSearch } from 'react-icons/bi'
import { MdApps } from 'react-icons/md'
import { MainData2 } from './data'

const BottomNav = () => {
    return (
        <div className='bottom-nav'>

            <div className="left-logo-container">
                <button className="menu-button">
                    <FiMenu />
                </button>
                <Link to='/' className='logo'>
                    <div className="inner-logo"></div>
                </Link>
                <div className="apps-container">
                    <button className="button app-button">
                        <MdApps />
                    </button>
                </div>
            </div>

            <div className='nav-links'>
                {MainData2.map((props) => {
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

            <div className='nav-auth'>        
                <button className="search-button">
                    <BiSearch />
                </button>      
                <Link to='/' className='link1'>
                    <FormattedMessage id='log-in' defaultMessage='Log In' />
                </Link>
                <Link to='/' className='link2'>
                    <FormattedMessage id='sign-up' defaultMessage='Sign Up' />
                </Link>
            </div> 

        </div>
    )
}

export default BottomNav