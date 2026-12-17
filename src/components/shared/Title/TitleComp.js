import React from 'react'
import './titleComp.scss'

const TitleComp = (props) => {
    return (
        <div className='shared-title-component flex-box'>
            {props.title ? <h1 className='middle-title'>{props.title}</h1> : null}
            {props.text ? <p data-aos="fade-right"
                                data-aos-easing="ease-in-sine"
                                className='shared-text'>
                                    {props.text}
                            </p>: 
            null }
        </div>
    )
}

export default TitleComp