import React from 'react'
import './ourSolutions.scss'
import { Data } from './data'
import Carousel from 'react-elastic-carousel'
import { FormattedMessage } from 'react-intl'
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs'
import MainItem from '../MainItem/MainItem'

const breakPoints = [
    { width: 450, itemsToShow: 1 },
    { width: 600, itemsToShow: 2 }
];

const OurSolutions = () => {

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
        <div className='shared-our-solutions'>
            <h1 className='small-title centered-text' data-aos="fade-up" data-aos-anchor-placement="bottom-bottom">
                <FormattedMessage id='our-solutions' defaultMessage='Our Solutions' />
            </h1>
            <Tabs>
                <TabList>
                    <Tab><FormattedMessage id='by-business-type' defaultMessage='By business type' /></Tab>
                    <Tab><FormattedMessage id='by-model' defaultMessage='By model' /></Tab>
                    <Tab><FormattedMessage id='by-role' defaultMessage='By role' /></Tab>
                </TabList>
                <div className="tabPanel">
                    {Data.map((props) => {
                        return(
                            <TabPanel key={props.id}>
                                <div className="inner-tab-panel flex-box">
                                    <MainItem 
                                        title={props.mainTitle}
                                        text={props.mainText}
                                        link1={props.link}
                                        to1={props.to}
                                        line='line'
                                    />

                                    <div className="slider-container">
                                        <Carousel className={`slider ${props.cls}`} 
                                            breakPoints={breakPoints} 
                                            ref={carouselRef}
                                            onPrevStart={onPrevStart}
                                            onNextStart={onNextStart}
                                            disableArrowsOnEnd={false}
                                        >
                                            {props.items.map((l) => {
                                                return(
                                                    <div className="card">
                                                        <div className="icon" style={{content: `url(${l.icon})`}}></div>
                                                        <h6>{l.title}</h6>
                                                        <p>{l.text}</p>
                                                    </div>
                                                )
                                            })}
                                        </Carousel>
                                    </div>
                                </div>
                                
                            </TabPanel>
                        )
                    })}
                </div>
            </Tabs>
        </div>
    )
}

export default OurSolutions