import React from 'react'
import './styles/paymentPackage.scss'
import TitleComp from '../../shared/Title/TitleComp'
import { FormattedMessage } from 'react-intl'
import { Link } from 'react-router-dom'

const PaymentPackage = () => {
    return (
        <div className='payment-package'>
            <TitleComp 
                title={<FormattedMessage id='home-paymentPackage-title' defaultMessage='A completely integrated payment product package' />}
                text={<FormattedMessage id='home-paymentPackage-text' defaultMessage="We provide everything needed to create websites and apps that collect payments and send payouts globally. Paymentgate's payment solutions support payments for online and in-store merchants, subscription businesses, software platforms and marketplaces, and everything in between." />}
            />
            <div className="images flex-box">
                <div className="img1" data-aos='flip-left'></div>
                <div className="img2" data-aos='flip-left'></div>
            </div>
            <div className="centered-item">
                <Link to='/' className='hover-button'>
                    <FormattedMessage id='start-with-payments' defaultMessage='Start with payments' />
                </Link>
            </div>
        </div>
    )
}

export default PaymentPackage