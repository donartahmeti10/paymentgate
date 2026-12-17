import React from 'react'
import { BsArrowRight } from 'react-icons/bs'
import { FormattedMessage } from 'react-intl'
import { Link } from 'react-router-dom'
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs'
import { ProductsData1 } from '../data'
import Carousel from 'react-elastic-carousel'

const ProductsMenu = () => {
    return (
        <div className='bottom-nav-megamenu products-megamenu'>
            <Tabs className='tabs'>
                <TabList>
                    <Tab>
                        <FormattedMessage id='payments' defaultMessage='Payments' />
                    </Tab>
                    <Tab>
                        <FormattedMessage id='financial services' defaultMessage='Financial services' />
                    </Tab>
                    <Tab>
                        <FormattedMessage id='business operations' defaultMessage='Business operations' />
                    </Tab>
                    <Tab>
                        <FormattedMessage id='toolbox' defaultMessage='Toolbox' />
                    </Tab>
                    <Tab>
                        <FormattedMessage id='apis & integrations' defaultMessage='APIs & integrations' />
                    </Tab>
                    <Tab>
                        <FormattedMessage id='monetization platform' defaultMessage='Monetization platform' />
                    </Tab>
                    <Tab>
                        <FormattedMessage id='ecommerce' defaultMessage='Ecommerce' />
                    </Tab>
                </TabList>

                <div className="tab-panel">
                    {ProductsData1.map((props) => {
                        return(
                            <TabPanel key={props.categoryId}>
                                <div className={`inner-panel ${props.categoryId}`}>
                                    {props.links ? 
                                        <div className="inner-links">
                                            <h5>{props.category}</h5>
                                            {props.links.map((l) => {
                                                return(
                                                    <Link to={l.to} key={l.id} className='megamenu-link'>
                                                        <div className="icon-container centered-item">
                                                            <div className="icon" style={{content: `url(${l.icon})`}}></div>
                                                        </div>
                                                        <div className="block">
                                                            <h6>{l.title}</h6>
                                                            {l.text ? <p>{l.text}</p> : null}
                                                        </div>
                                                    </Link>
                                                )
                                            })}
                                            <div className="link centered-item">
                                                <Link to={props.to1}>
                                                    <FormattedMessage id='see-all' defaultMessage='See all' />
                                                    <BsArrowRight />
                                                </Link>
                                            </div>
                                        </div>
                                    : null }
                                    {props.slider ? 
                                        <div className="slider-container">
                                            <Carousel className='slider' itemsToShow={1}>
                                                {props.slider.map((l) => {
                                                    return(
                                                        <div className="slider-item" key={l.id}>
                                                            <div className="logo"></div>
                                                            <h6>{l.title}</h6>
                                                            <p>{l.text}</p>
                                                        </div>
                                                    )
                                                })}
                                            </Carousel>
                                            <Link to={props.sliderTo}>
                                                <FormattedMessage id='learn-more' defaultMessage='Learn more' />
                                            </Link>
                                        </div>
                                    : null }
                                </div>
                            </TabPanel>
                        )
                    })}
                </div>
            </Tabs>
        </div>
    )
}

export default ProductsMenu