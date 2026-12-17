import React from 'react'
import './styles/paymentgateBilling.scss'
import { FormattedMessage } from 'react-intl'
import MainItem from '../../shared/MainItem/MainItem'
import { VscCircleFilled } from 'react-icons/vsc'

const PaymentgateBilling = () => {
    return (
        <div className='paymentgate-billing flex-box'>
            <div className="images">
                <div className="img"></div>
                <div className="card">
                    <h6><FormattedMessage id='frequency-change' defaultMessage='Frequency Change' /></h6>
                    <div className="item">
                        <span><FormattedMessage id='trigger-condition' defaultMessage='Trigger Condition'/></span>
                        <div className="text">
                           <VscCircleFilled /><FormattedMessage id='upon-specific-date' defaultMessage='Upon Specific Date'/>
                        </div>
                    </div>
                    <div className="item">
                        <span><FormattedMessage id='end-date' defaultMessage='End Date'/></span>
                        <div className="text">
                            <FormattedMessage id='align-to-subscription-date' defaultMessage='Align to Subscription Date'/>
                        </div>
                    </div>
                    <div className="item">
                        <span><FormattedMessage id='billing-period' defaultMessage='Billing Period'/></span>
                        <div className="text">
                            <FormattedMessage id='month' defaultMessage='Month'/>
                        </div>
                    </div>
                </div>
            </div>
            <MainItem 
                subtitle={<FormattedMessage id='paymentgate-billing' defaultMessage='Paymentgate billing' />}
                title={<FormattedMessage id='home-PaymentgateBilling-title' defaultMessage='Monetize new offerings. Bill with agility' />}
                text={<FormattedMessage id='home-PaymentgateBilling-text' defaultMessage='Launch new pricing models, enable subscription changes across channels, and scale billing operations to millions of subscribers.' />}
                link1={<FormattedMessage id='explore-paymentgate-billing' defaultMessage='Explore Paymentgate Billing' />}
                to1='/'
                line='line'
            />
        </div>
    )
}

export default PaymentgateBilling