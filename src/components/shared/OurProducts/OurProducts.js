import React from 'react'
import './ourProducts.scss'
import { Link } from 'react-router-dom'
import Carousel from 'react-elastic-carousel'
import { FormattedMessage } from 'react-intl'
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs'
import { Data } from './data'
import { BsArrowRight } from 'react-icons/bs'

const breakPoints = [
    { width: 450, itemsToShow: 1 },
    { width: 600, itemsToShow: 2 },
    { width: 800, itemsToShow: 3 },
    { width: 1000, itemsToShow: 4 }
];

const OurProducts = () => {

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
        <div className='shared-our-products'>
            <h1 className='small-title centered-text' data-aos="fade-up" data-aos-anchor-placement="bottom-bottom">
                <FormattedMessage id='our-products' defaultMessage='Our Products' />
            </h1>
            <Tabs>
                <TabList>
                    <Tab><FormattedMessage id='payments' defaultMessage='Payments' /></Tab>
                    <Tab><FormattedMessage id='financial-services' defaultMessage='Financial services' /></Tab>
                    <Tab><FormattedMessage id='business-operations' defaultMessage='Business operations' /></Tab>
                    <Tab><FormattedMessage id='toolbox' defaultMessage='Toolbox' /></Tab>
                    <Tab><FormattedMessage id='apis-&-integrations' defaultMessage='APIs & integrations' /></Tab>
                </TabList>
                <div className="tabPanel">
                    {Data.map((props) => {
                        return(
                            <TabPanel key={props.id}>
                                <Carousel className={`slider ${props.cls}`} 
                                    breakPoints={breakPoints} 
                                    ref={carouselRef}
                                    onPrevStart={onPrevStart}
                                    onNextStart={onNextStart}
                                    disableArrowsOnEnd={false}
                                >
                                    {props.items.map((l) => {
                                        return(
                                            <div className="card" key={l.title}>
                                                <div className="category">{l.category}</div>
                                                <div className="info">
                                                    <div className="top">
                                                        <div className="icon" style={{content:`url(${l.icon})`}}></div>
                                                        <h6>{l.title}</h6>
                                                        <p className='shared-text'>{l.text}</p>
                                                    </div>
                                                    <Link to={l.to}>
                                                        <FormattedMessage id='learn-more' defaultMessage='Learn more' />
                                                        <BsArrowRight />
                                                    </Link>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </Carousel>
                            </TabPanel>
                        )
                    })}
                </div>
            </Tabs>
        </div>
    )
}

export default OurProducts