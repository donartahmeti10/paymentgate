import React from 'react'
import './styles/simplifyPayments.scss'
import { FormattedMessage } from 'react-intl'
import MainItem from '../../shared/MainItem/MainItem'

const SimplifyPayments = () => {
    return (
        <div className='simplify-payments'>
            <div className="flex-box row1">
                <div className="img img1"></div>
                <MainItem 
                    subtitle={<FormattedMessage id='paymentgate-collect' defaultMessage='Paymentgate Collect' />}
                    title={<FormattedMessage id='home-SimplifyPayments-title1' defaultMessage='Simplify payments. Collect cash.' />}
                    text={<FormattedMessage id='home-SimplifyPayments-text1' defaultMessage='​​Unlock 35+ payment gateways, turn invoices into cash, and recover up to 20% more failed transactions, thanks to machine learning.' />}
                    link1={<FormattedMessage id='explore-paymentgate-collect' defaultMessage='Explore Paymentgate Collect' />}
                    to1='/'
                    line='line'
                />
            </div>
            <div className="flex-box row2">
                <MainItem 
                    subtitle={<FormattedMessage id='paymentgate-mobile' defaultMessage='Paymentgate Mobile' />}
                    title={<FormattedMessage id='home-SimplifyPayments-title2' defaultMessage='Process mobile payments with Paymentgate Mobile' />}
                    text={<FormattedMessage id='home-SimplifyPayments-text2' defaultMessage='With one single API integration, you get instant access to all 150 local payment methods as well as the complete set of payment services.' />}
                    link1={<FormattedMessage id='explore-paymentgate-mobile' defaultMessage='Explore Paymentgate Mobile' />}
                    to1='/'
                    line='line'
                />
                <div className="img img2"></div>
            </div>
        </div>
    )
}

export default SimplifyPayments