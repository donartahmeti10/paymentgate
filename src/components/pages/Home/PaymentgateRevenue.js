import React, { useState } from 'react'
import './styles/paymentgateRevenue.scss'
import { FormattedMessage } from 'react-intl'
import MainItem from '../../shared/MainItem/MainItem'
import { MdKeyboardArrowUp } from 'react-icons/md'

const PaymentgateRevenue = () => {

    const [year, setYear] = useState(2022);

    return (
        <div className='paymentgate-revenue flex-box'>
            <MainItem 
                subtitle={<FormattedMessage id='paymentgate-revenue' defaultMessage='Paymentgate revenue' />}
                title={<FormattedMessage id='home-PaymentgateRevenue-title' defaultMessage='Recognize, reconcile, and analyze revenue in real time.' />}
                text={<FormattedMessage id='home-PaymentgateRevenue-text' defaultMessage='Close your books faster and generate insights in real-time.' />}
                link1={<FormattedMessage id='explore-paymentgate-revenue' defaultMessage='Explore Paymentgate Revenue' />}
                to1='/'
                line='line'
            />

            <div className="images">
                <div className="img"></div>

                <div className="card card1">
                    <div className="info">
                        <h5><FormattedMessage id='revenue' defaultMessage='Revenue' /></h5>
                        <h6>120M</h6>
                        <div className="item">
                            <div className="circle circle1"></div>
                            <div className="line-container"><div className="line line1"></div></div>
                        </div>
                        <div className="item">
                            <div className="circle circle2"></div>
                            <div className="line-container"><div className="line line2"></div></div>
                        </div>
                        <div className="item">
                            <div className="circle circle3"></div>
                            <div className="line-container"><div className="line line3"></div></div>
                        </div>
                        <div className="item">
                            <div className="circle circle4"></div>
                            <div className="line-container"><div className="line line4"></div></div>
                        </div>
                    </div>
                    <div className="chart"></div>
                </div>

                <div className="card card2">
                    <div className="inline">
                        <h5><FormattedMessage id='Spent this year' defaultMessage='Spent this year' /></h5>
                        <span>56% <MdKeyboardArrowUp /></span>
                    </div>
                   <select onChange={(e) => setYear(e.target.value)} name='year'>
                        <option value='2022'>2022</option>
                        <option value='2021'>2021</option>
                        <option value='2020'>2020</option>
                        <option value='2019'>2019</option>
                   </select>
                </div>
            </div>
        </div>
    )
}

export default PaymentgateRevenue