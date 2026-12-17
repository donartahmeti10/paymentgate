import React from 'react'
import './ourNews.scss'
import TitleComp from '../Title/TitleComp'
import { FormattedMessage } from 'react-intl'
import Carousel from 'react-elastic-carousel'
import { Data } from './data'
import { VscCircleFilled } from 'react-icons/vsc'

const breakPoints = [
    { width: 1, itemsToShow: 1 },
    { width: 600, itemsToShow: 2 },
    { width: 800, itemsToShow: 3 }
];


const OurNews = () => {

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
        <div className='shared-our-news'>
            <TitleComp 
                title={<FormattedMessage id='our-news' defaultMessage='Our News' />}
                text={<FormattedMessage id='OurNews-text' defaultMessage='We are headquartered in San Francisco with offices in Berlin, Las Vegas, Kiev, Istanbul, Manila and Amsterdam. We are always looking for people who are diverse, smart and looking to take us to the next level.' />}
            />
            <Carousel className="slider" 
                breakPoints={breakPoints} 
                ref={carouselRef}
                onPrevStart={onPrevStart}
                onNextStart={onNextStart}
                disableArrowsOnEnd={false}
            >
                {Data.map((props) => {
                    return(
                        <div className="card" key={props.id}>
                            <div className="img" style={{content: `url(${props.img})`}}></div> 

                            <div className="info">
                                <div>
                                    <h5 className='uppercase'>{props.category}</h5>
                                    <h6 data-aos="fade-right" data-aos-easing="ease-in-sine">{props.title}</h6>
                                    <p>{props.text}</p>
                                </div>

                                <div className="inline">
                                    <div className="profile" style={{content: `url(${props.profile})`}}></div>
                                    <div className="block">
                                        <div className="name" data-aos="fade-left" data-aos-easing="ease-in-sine">
                                            {props.name}
                                        </div>
                                        <div className="inline inline1">
                                            <span>{props.day} {props.month} {props.year}</span>
                                            <span><VscCircleFilled /></span>
                                            <span>
                                                {props.read}&nbsp;
                                                <FormattedMessage id='min-read' defaultMessage='min read' />
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                        </div>
                    )
                })}
            </Carousel>
        </div>
    )
}

export default OurNews