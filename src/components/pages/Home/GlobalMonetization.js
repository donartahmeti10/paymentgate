import React from 'react'
import './styles/globalMonetization.scss'
import { FormattedMessage } from 'react-intl'
import TitleComp from '../../shared/Title/TitleComp'
import { Data1 } from './data'
import { Link } from 'react-router-dom'

const GlobalMonetization = () => {
    return (
        <div className='global-monetization-platform'>
            <TitleComp 
                title={<FormattedMessage id='global-monetization-title' defaultMessage='All in one global monetization platform' />}
                text={<FormattedMessage id='global-monetization-text' defaultMessage='Paymentgate is an all-in-one global monetization platform for digital content, virtual goods, and web 
                services. Paymentgate features over 100+ payment options allowing you to monetize your users around the world.' />}
            />
            <div className="items">
                {Data1.map((props) => {
                    return(
                        <div className="item" key={props.id}>
                            <div className="icon" data-aos='zoom-in-up'>{props.icon}</div>
                            <h6>{props.title}</h6>
                            <p>{props.text}</p>
                        </div>
                    )
                })}
            </div>
            <div className="centered-item">
                <Link to='/' className='hover-button'>
                    <FormattedMessage id='view-all' defaultMessage='View all' />
                </Link>
            </div>
        </div>
    )
}

export default GlobalMonetization