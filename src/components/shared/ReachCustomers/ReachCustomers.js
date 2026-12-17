import React from 'react'
import './reachCustomers.scss'
import TitleComp from '../Title/TitleComp'
import { FormattedMessage } from 'react-intl'
import { BsFillPlayFill } from 'react-icons/bs'
import { Data1 } from './data'

const ReachCustomers = () => {
    return (
        <div className='shared-reach-customers'>
            <TitleComp 
                title={<FormattedMessage id='reach-4-billion-customers' defaultMessage='Reach 4 Billion Customers' />}
                text={<FormattedMessage id='shared-reachCustomers-text' defaultMessage='Paymentgate is the first payment provider to partner with all major payment methods in 200 local regions, including China, Brazil, Russia, and Korea to offer more than 150 local payment methods, including e-wallets, bank transfers, prepaid cards, and cash options.' />}
            />
            <div className="video-container">
                <button className="play">
                    <BsFillPlayFill />
                </button>
            </div>
            <div className="all-logos">
                <div className="main-logo"></div>
                <div className="other-logos">
                    {Data1.map((props, i) => {
                        return(
                            <div className="logo-container" key={i}>
                                <div className="logo" style={{content: `url(${props.logo})`}}></div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}

export default ReachCustomers