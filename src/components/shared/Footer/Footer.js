import React, { useState } from 'react';
import { BiCog, BiEnvelope } from 'react-icons/bi';
import { FormattedMessage } from 'react-intl';
import { Link } from 'react-router-dom';
import { FooterData } from './data'
import SelectLanguage from '../SelectLanguage/SelectLanguage';
import './footer.scss'
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter, FaRedditAlien } from 'react-icons/fa'
import { MdKeyboardArrowDown } from 'react-icons/md';
import SettingsMenu from './SettingsMenu/SettingsMenu';
import { IoPhonePortraitOutline } from 'react-icons/io5'

const Footer = (props) => {

    const [email, setEmail] = useState('');
    const [mode, setMode] = useState(() => localStorage.getItem("mode"));

    const [settings, setSettings] = useState(false);
    const showSettings = () => {
        setSettings(!settings);
    }

    function handleSubmit(e){
        e.preventDefault();
    }

    return(
        <footer className='shared-footer'>

            <div className="main-item">
                <h6>
                    <FormattedMessage id='footer-title1' 
                        defaultMessage='Don’t waste time reach your goals' />
                </h6>
                <p>
                    <FormattedMessage id='footer-text1' 
                        defaultMessage='Join over 50.000 users now' />
                </p>
                <Link to='/' className='hover-button'>
                    <FormattedMessage id='get-started1' defaultMessage='Get Started' />
                </Link>
            </div>

            <div className="buttons-container">
                <div className="left">
                    <Link to='/'>
                        <div className="logo"></div>
                    </Link>
                    <p>
                        <FormattedMessage id='footer-text2' 
                            defaultMessage='Unlock your payments potential today' />
                    </p>
                </div>

                <div className="right">
                    <div className="item item1">
                        <p>
                            <FormattedMessage id='follow-us' defaultMessage='Follow us' />
                        </p>
                        <div className="inline">
                            <a href='#' className='centered-item'><FaRedditAlien /></a>
                            <a href='#' className='centered-item'><FaInstagram /></a>
                            <a href='#' className='centered-item'><FaTwitter /></a>
                            <a href='#' className='centered-item'><FaFacebookF /></a>
                            <a href='#' className='centered-item'><FaLinkedinIn /></a>
                        </div>
                    </div>
                    <div className="item">
                        <p>
                            <FormattedMessage id='get-our-app' defaultMessage='Get our app' />
                        </p>
                        <div className="inline">
                            <button>
                                <div className="icon icon2"></div>
                                <div className="block">
                                    <small>Download on the</small>
                                    <h5>App Store</h5>
                                </div>
                            </button>
                            <button className='button1'>
                                <div className="icon icon1"></div>
                                <div className="block">
                                    <small>GET IT ON</small>
                                    <h5>Google Play</h5>
                                </div>
                            </button>
                        </div>
                    </div>
                </div>
            </div>


            <div className='all-footer-links'>
                {FooterData.map((props) => {
                    return(
                        <div className="footer-list">
                            <h6>{props.category}</h6>
                            <div className="links">
                                {props.links.map((l) => {
                                    return (
                                        <Link key={l.to} to={l.to} className="footer-item">
                                            {l.link}
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    )
                })}
            </div> 

            <div className="email-container">
                <div className="block">
                    <h6>
                        <FormattedMessage id='footer-email-title' 
                            defaultMessage='Scale your business globally with Paymentgate' />
                    </h6>
                    <p>
                        <FormattedMessage id='footer-email-text' 
                        defaultMessage='Follow us for the latest news and updates about Paymentgate' />
                    </p>
                </div>
                
                <form onSubmit={handleSubmit}>
                    <span><BiEnvelope /></span>
                    <input type="email" 
                        value={email}
                        name='email'
                        id='email'
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder='Enter your email'
                    />
                    <button type='submit'>
                        <FormattedMessage id='Subscribe' defaultMessage='Subscribe' />
                    </button>
                </form>
            </div>

            <div className="last-row">
                <p className='p2'>
                    <FormattedMessage id='footer-p2' 
                        defaultMessage='@ 2022 PaymentGate. All Rights Reserved. ' />
                </p>
                <div className="links">
                    <Link to='/'>
                        <FormattedMessage id='legal-policies' defaultMessage='Legal Policies' />
                    </Link>
                    <Link to='/'>
                        <FormattedMessage id='privacy-policy' defaultMessage='Privacy Policy' />
                    </Link>
                    <Link to='/'>
                        <FormattedMessage id='terms-of-service' defaultMessage='Terms of Service' />
                    </Link>
                    <Link to='/'>
                        <FormattedMessage id='cookies-policy' defaultMessage='Cookies Policy' />
                    </Link>
                </div>
                <div className="right">
                    <div className="phone">
                        <IoPhonePortraitOutline />+0800 252 22 442
                    </div>
                    <div className="settings-container">
                        <div className="settings-icon" onClick={showSettings}>
                            <BiCog className='icon1' />
                            <MdKeyboardArrowDown className='icon2' />
                        </div>
                        {settings ? <SettingsMenu /> : null }
                    </div>
                    <SelectLanguage
                        setLanguage={props.setLanguage}
                        language={props.language}
                    />

                </div>
            </div>
            
          
        </footer>
    )
};

export default Footer;
