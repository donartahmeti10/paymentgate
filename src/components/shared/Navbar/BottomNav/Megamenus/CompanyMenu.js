import React from 'react'
import { CompanyData1, CompanyData2 } from '../data'
import { BsArrowRight } from 'react-icons/bs'
import { FormattedMessage } from 'react-intl'
import { Link } from 'react-router-dom'

const CompanyMenu = () => {
    return (
        <div className='bottom-nav-megamenu company-megamenu'>
            <div className="left-links">
                {CompanyData1.map((props) => {
                    return(
                        <div className={`category ${props.categoryId}`} key={props.categoryId}>
                            <div>
                                <h5>{props.category}</h5>
                                <div className="links">
                                    {props.links.map((l) => {
                                        return(
                                            <Link to={l.to} className='megamenu-link'>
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
                                </div>
                            </div>
                            <div className="link centered-item">
                                <Link to={props.to1}>
                                    <FormattedMessage id='see-all' defaultMessage='See all' />
                                    <BsArrowRight />
                                </Link>
                            </div>
                        </div>
                    )
                })}
            </div>
            <div className="other-links">
                <h5>
                    <FormattedMessage id='how-we-work' defaultMessage='How we work' />
                </h5>
                {CompanyData2.map((props) => {
                    return(
                        <div className="item" key={props.id}>
                            <h6>{props.category}</h6>
                            <div className="links2">
                                {props.links.map((l) => {
                                    return(
                                        <Link to={l.to} key={l.id}>
                                            {l.link}
                                        </Link>
                                    )
                                })}
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default CompanyMenu