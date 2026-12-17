import React, { useState } from 'react'
import './whyPaymentgate.scss'
import TitleComp from '../Title/TitleComp'
import { FormattedMessage } from 'react-intl'
import VisibilitySensor from "react-visibility-sensor";
import CountUp from "react-countup";

const Data = [
    {
        id:1,
        nr:40,
        text:<FormattedMessage id='WhyPaymentgate-text1' defaultMessage='Sell More Digital Goods Globally' />
    },
    {
        id:2,
        nr:20,
        text:<FormattedMessage id='WhyPaymentgate-text2' defaultMessage='Accelerate Time to Market' />
    },
    {
        id:3,
        nr:18,
        text:<FormattedMessage id='WhyPaymentgate-text3' defaultMessage='Integrated Recurring Revenue Management' />
    },
    {
        id:4,
        nr:15,
        text:<FormattedMessage id='WhyPaymentgate-text4' defaultMessage='Leverage New Distribution Channels' />
    },
    {
        id:5,
        nr:30,
        text:<FormattedMessage id='WhyPaymentgate-text5' defaultMessage='Trusted Industry Leader' />
    }
]
const WhyPaymentgate = () => {

    const [viewPortEntered, setViewPortEntered] = useState(false);


    return (
        <div className='shared-why-paymentgate'>
            <TitleComp 
                title={<FormattedMessage id='why-choose-paymentgate' defaultMessage='Why Choose Paymentgate' />}
                text={<FormattedMessage id='whyPaymentgate-text' defaultMessage="The global eCommerce platform that maximizes your sales of software, SaaS and digital solutions" />}
            />

            <div className="items">
                {Data.map((props) => {
                    return(
                        <div className="item" key={props.id}>
                            <h6>
                                +<CountUp end={props.nr} duration={1.75} useEasing={true} start={viewPortEntered ? null : 10}>
                                    {({ countUpRef }) => {
                                         return (
                                            <VisibilitySensor
                                                active={!viewPortEntered}
                                                onChange={isVisible => {
                                                    if (isVisible) {
                                                        setViewPortEntered(true);
                                                    }
                                                }}
                                                delayedCall
                                                >
                                                    <span ref={countUpRef}></span>
                                                    </VisibilitySensor>
                                                );
                                            }}
                                </CountUp>%
                            </h6>
                            <p className='shared-text'>{props.text}</p>
                        </div>
                    )
                })}
            </div>

        </div>
    )
}

export default WhyPaymentgate