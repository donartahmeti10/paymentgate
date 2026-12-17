import React from 'react'
import { FormattedMessage } from 'react-intl'
import './styles/banner.scss'
import MainItem from '../../shared/MainItem/MainItem'
import { FaVideo } from 'react-icons/fa'

const Banner1 = () => {
    return (
        <div className='banner flex-box'>
            <MainItem 
                subtitle={<FormattedMessage id='Unified platform' defaultMessage='Unified platform' />}
                title={<FormattedMessage id='home-banner-title' defaultMessage='A fully integrated suite of payment products' />}
                text={<FormattedMessage id='home-banner-text' defaultMessage='Powering leading industries with a complete set of payment solutions and services to help you run your business from day one.' />}
                link1={<FormattedMessage id='learn-more' defaultMessage='Learn more' />}
                link2={<FormattedMessage id='play-video' defaultMessage='Play Video' />}
                to1='/'
                to2='/'
                icon2={<FaVideo />}
            />
            <div className="img"></div>
         
        </div>
    )
}

export default Banner1
