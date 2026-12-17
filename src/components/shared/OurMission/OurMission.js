import React from 'react'
import './ourMission.scss'
import Carousel from 'react-elastic-carousel'
import { Data } from './data';
import { AiFillStar } from 'react-icons/ai';
import TitleComp from '../Title/TitleComp'
import { FormattedMessage } from 'react-intl'
import { RiDoubleQuotesR } from 'react-icons/ri';


const OurMission = () => {

    const carouselRef = React.useRef(null);
    const onNextStart = (currentItem, nextItem) => {
        if (currentItem.index === nextItem.index) {
          carouselRef.current.goTo(0);
        }
    };
    const onPrevStart = (currentItem, nextItem) => {
        if (currentItem.index === nextItem.index) {
          carouselRef.current.goTo('single-slide'.length);
        }
    };

    return (
        <div className='shared-our-mission'>

            <TitleComp 
                title={<FormattedMessage id='our-paymentgate-mission' defaultMessage='Our Paymentgate Mission' />}
                text={<FormattedMessage id='OurMission-text' defaultMessage='We are headquartered in San Francisco with offices in Berlin, Las Vegas, Kiev, Istanbul, Manila and Amsterdam. We are always looking for people who are diverse, smart and looking to take us to the next level.' />}
            />
            <div className="slider-container">
                <Carousel className="slider" 
                    itemsToShow={1}
                    ref={carouselRef}
                    onPrevStart={onPrevStart}
                    onNextStart={onNextStart}
                    disableArrowsOnEnd={false}
                >
                    {Data.map((props) => {
                        return(
                            <div className="card-container" key={props.id}>
                                <div className="quote"><RiDoubleQuotesR /></div>
                                <div className="card">
                                    <div className="top">
                                        <h6>{props.title}</h6>
                                        <p>{props.text}</p>
                                    </div>
                                    <div className="bottom">
                                        <div className="inline">
                                            <div className="profile" style={{content: `url(${props.profile})`}}></div>
                                            <div className="block">
                                                <div className="name">{props.name}</div>
                                                <div className="job">{props.job}</div>
                                            </div>
                                        </div>
                                        <div className="reviews">
                                            <AiFillStar /> &nbsp;({props.reviews})
                                        </div>
                                    </div>

                                </div>
                            </div>
                        )
                    })}
                </Carousel>
            </div>
            
        </div>
    )
}

export default OurMission