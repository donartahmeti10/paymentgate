import React from 'react'
import './styles/personalBusiness.scss'
import { FormattedMessage } from 'react-intl'
import MainItem from '../../shared/MainItem/MainItem'


const PersonalBusiness = () => {
    return (
        <div className='personal-business flex-box'>
            <div className="img" data-aos='flip-left'></div>
            <MainItem 
                title={<FormattedMessage id='home-PersonalBusiness-title' defaultMessage='It’s time to make business personal and service your customers as individuals' />}
                text={<FormattedMessage id='home-PersonalBusiness-text' defaultMessage="Paymentgate is an all-in-one global monetization platform for digital content, virtual goods, and web services. Paymentgate features over 100+ payment options allowing you to monetize your users around the world." />}
                link1={<FormattedMessage id='learn-more' defaultMessage='Learn more' />}
                to1='/'
                line='line'
            />

        </div>
    )
}

export default PersonalBusiness