import React from 'react'
import './styles/businessExpands.scss'
import { FormattedMessage } from 'react-intl'
import MainItem from '../../shared/MainItem/MainItem'
import { Data3 } from './data'

const BusinessExpands = () => {
    return (
        <div className='business-expands flex-box'>
            <MainItem 
                title={<FormattedMessage id='home-BusinessExpands-title' defaultMessage='Choose Only What You Need; Add as Your Business Expands' />}
                text={<FormattedMessage id='home-BusinessExpands-text' defaultMessage="Whether you're tapping into international markets, looking to boost conversion rates or running a subscription-based business, Paymentgate can help you tackle the complexities of digital commerce, globally. Our platform's modular design was created to meet these dynamic needs:" />}
                link1={<FormattedMessage id='learn-more' defaultMessage='Learn more' />}
                to1='/'
                line='line'
            />

            <div className="items">
                {Data3.map((props) => {
                    return(
                        <div className="item" key={props.id} data-aos='zoom-in-up'>
                            <div className="main">
                                <div className="icon">{props.icon}</div>
                                <p>{props.text}</p>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default BusinessExpands