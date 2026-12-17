import { FormattedMessage } from "react-intl";

import { RiPriceTag3Line } from 'react-icons/ri'
import { FaGlobeAmericas } from 'react-icons/fa'
import { AiFillDollarCircle } from 'react-icons/ai'

export const Data = [
    {
        id:1,
        icon: <FaGlobeAmericas />,
        text:<FormattedMessage id='sellInternationally-text1' defaultMessage='Start selling in minutes in over 200+ countries and territories.' />
    },
    {
        id:2,
        icon: <RiPriceTag3Line />,
        text:<FormattedMessage id='sellInternationally-text2' defaultMessage='Integrate quickly with any of 120+ carts' />
    },
    {
        id:3,
        icon: <AiFillDollarCircle />,
        text:<FormattedMessage id='sellInternationally-text3' defaultMessage='Provide your global customers with the localized buying experience they expect' />
    }
]