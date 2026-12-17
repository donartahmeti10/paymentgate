import React from 'react'
import './styles/growCustomer.scss'
import { FormattedMessage } from 'react-intl'
import MainItem from '../../shared/MainItem/MainItem'
import { Data4 } from './data'

const GrowCustomer = () => {
    return (
        <div className='flex-box grow-customers'>
            <MainItem 
                title={<FormattedMessage id='home-GrowCustomer-title' defaultMessage='Grow Customer Lifetime Value and Improve Retention' />}
                text={<FormattedMessage id='home-GrowCustomer-text' defaultMessage="Selling subscriptions has never been easier. Here you'll find everything you need to accept payments, manage subscriptions, and prevent churn, all with the ultimate goal of having happy customers who will renew your service." />}
                link1={<FormattedMessage id='learn-more' defaultMessage='Learn more' />}
                to1='/'
                line='line'
            />
            <div className="items">
                {Data4.map((props) => {
                    return(
                        <div className="item" key={props.id}>
                            <div className="icon">{props.icon}</div>
                            <p className='shared-text'>{props.text}</p>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default GrowCustomer