import React from 'react'
import './sellInternationally.scss'
import { Link } from 'react-router-dom'
import TitleComp from '../Title/TitleComp'
import { FormattedMessage } from 'react-intl'
import { Data } from './data'

const SellInternationally = () => {
    return (
        <div className='shared-sell-internationally'>
            <TitleComp 
                title={<FormattedMessage id='sellInternationally-title' defaultMessage='Everything You Need to Sell Domestically and Internationally' />}
                text={<FormattedMessage id='sellInternationally-text' defaultMessage='We enable merchants to accept mobile and online payments from buyers worldwide, no matter if you sell physical or digital goods and services, one-time or on a recurring basis. Our payment processing is seamless, safe, and reliable, no matter where you are on the map.' />}
            />

            <div className="items">
                {Data.map((props) => {
                    return(
                        <div className="item" key={props.id}>
                            <div className="icon">{props.icon}</div>
                            <p className='shared-text'>{props.text}</p>
                        </div>
                    )
                })}
            </div>
            
            <div className="centered-item">
                <Link to='/' className='hover-button'>
                    <FormattedMessage id='learn-more' defaultMessage='Learn more' />
                </Link>
            </div>
        </div>
    )
}

export default SellInternationally