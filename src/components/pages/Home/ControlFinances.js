import React from 'react'
import './styles/controlFinances.scss'
import TitleComp from '../../shared/Title/TitleComp'
import { FormattedMessage } from 'react-intl'
import { Data2 } from './data'
import { Link } from 'react-router-dom'

const ControlFinances = () => {
    return (
        <div className='control-finances'>
            <TitleComp 
                title={<FormattedMessage id='home-ControlFinances-title' defaultMessage='One platform to accept payments, protect revenue, and control your finances.' />}
            />

            <div className="items">
                {Data2.map((props) => {
                    return(
                        <div className="item" key={props.id}>
                            <div className="icon" style={{content: `url(${props.icon})`}}></div>
                            <h6 data-aos='zoom-in-up'>{props.title}</h6>
                            <p>{props.text}</p>
                        </div>
                    )
                })}
            </div>
            <div className="centered-item">
                <Link to='/' className='hover-button'>
                    <FormattedMessage id='view-all' defaultMessage='View all' />
                </Link>
            </div>
        </div>
    )
}

export default ControlFinances