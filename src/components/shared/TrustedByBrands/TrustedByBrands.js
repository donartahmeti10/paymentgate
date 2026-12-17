import React from 'react'
import './trustedByBrands.scss'
import { FormattedMessage } from 'react-intl'

import logo1 from '../../../assets/shared/brands/logo1.svg'
import logo2 from '../../../assets/shared/brands/logo2.svg'
import logo3 from '../../../assets/shared/brands/logo3.svg'
import logo4 from '../../../assets/shared/brands/logo4.svg'
import logo5 from '../../../assets/shared/brands/logo5.svg'
import logo6 from '../../../assets/shared/brands/logo6.svg'
import logo7 from '../../../assets/shared/brands/logo7.svg'
import logo8 from '../../../assets/shared/brands/logo8.svg'
import logo9 from '../../../assets/shared/brands/logo9.svg'
import logo10 from '../../../assets/shared/brands/logo10.svg'

const Data = [
    {
        logo:logo1,
        id:1
    },
    {
        logo:logo2,
        id:2
    },
    {
        logo:logo3,
        id:3
    },
    {
        logo:logo4,
        id:4,
    },
    {
        logo:logo5,
        id:5
    },
    {
        logo:logo6,
        id:6
    },
    {
        logo:logo7,
        id:7
    },
    {
        logo:logo8,
        id:8
    },
    {
        logo:logo9,
        id:9
    },
    {
        logo:logo10,
        id:10
    }
]

const TrustedByBrands = () => {
    return (
        <div className='trusted-by-global-brands'>
            <h5 className='uppercase centered-text' data-aos="fade-up" data-aos-anchor-placement="top-bottom">
                <FormattedMessage id='trusted-by-leading-global-brands' 
                defaultMessage='Trusted by leading global brands' />
            </h5>
            <div className="items">
                {Data.map((props) => {
                    return(
                        <div className="logo-container" key={props.id}>
                            <div className="logo" style={{content: `url(${props.logo})`}}></div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default TrustedByBrands