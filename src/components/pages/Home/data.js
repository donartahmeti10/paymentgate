import { FormattedMessage } from 'react-intl'

import { HiShoppingCart, HiLightBulb } from 'react-icons/hi'
import { RiFocusLine, RiPercentFill, RiPriceTag3Line, RiUserHeartFill } from 'react-icons/ri'
import { FaGlobeAmericas, FaMoneyBillWave } from 'react-icons/fa'
import { IoMdPaper } from 'react-icons/io'
import { AiFillDollarCircle, AiFillCheckCircle, AiFillLike } from 'react-icons/ai'
import { BiWallet } from 'react-icons/bi'

import icon1 from '../../../assets/Home/icon1.svg'
import icon2 from '../../../assets/Home/icon2.svg'
import icon3 from '../../../assets/Home/icon3.svg'
import icon4 from '../../../assets/Home/icon4.svg'


export const Data4 = [
    {
        id:1,
        icon:<BiWallet />,
        text:<FormattedMessage id='home-GrowCustomer-text1' defaultMessage='Start selling in minutes in over 200+ countries and territories' />
    },
    {
        id:2,
        icon:<FaMoneyBillWave />,
        text:<FormattedMessage id='home-GrowCustomer-text2' defaultMessage='Provide customers with the localized buying experience they expect' />
    },
    {
        id:3,
        icon:<RiUserHeartFill />,
        text:<FormattedMessage id='home-GrowCustomer-text3' defaultMessage='Retain more customers and reduce churn' />
    },
    {
        id:4,
        icon:<AiFillCheckCircle />,
        text:<FormattedMessage id='home-GrowCustomer-text4' defaultMessage='We are 100% transparent to our customers' />
    }
]
export const Data3 = [
    {
        id:1,
        icon:<FaGlobeAmericas />,
        text:<FormattedMessage id='global-payments' defaultMessage='Global Payments' />
    },
    {
        id:2,
        icon:<RiPriceTag3Line />,
        text:<FormattedMessage id='Digital Commerce' defaultMessage='Digital Commerce' />
    },
    {
        id:3,
        icon:<AiFillDollarCircle />,
        text:<FormattedMessage id='subscription-billing' defaultMessage='Subscription Billing' />
    },
    {
        id:4,
        icon:<HiLightBulb />,
        text:<FormattedMessage id='risk-management-&-compliance' defaultMessage='Risk Management & Compliance' />
    },
    {
        id:5,
        icon:<AiFillLike />,
        text:<FormattedMessage id='partner-sales' defaultMessage='Partner Sales' />
    },
    {
        id:6,
        icon:<RiPercentFill />,
        text:<FormattedMessage id='global-tax-&-financial-services' defaultMessage='Global Tax & Financial Services' />
    }
]

export const Data2 = [
    {
        id:1,
        icon:icon1,
        title:<FormattedMessage id='Expand your business' defaultMessage='Expand your business' />,
        text:<FormattedMessage id='home-controlFinances-text1' defaultMessage='Easily add more payment methods and grow into new markets with local acquiring.' />
    },
    {
        id:2,
        icon:icon2,
        title:<FormattedMessage id='Connect online and offline' defaultMessage='Connect online and offline' />,
        text:<FormattedMessage id='home-controlFinances-text2' defaultMessage='Create superior customer experiences using cross-channel insights.' />
    },
    {
        id:3,
        icon:icon3,
        title:<FormattedMessage id='Uncover areas for growth' defaultMessage='Uncover areas for growth' />,
        text:<FormattedMessage id='home-controlFinances-text3' defaultMessage='Gain a deeper understanding of your business with all your global payment data in one place.' />
    },
    {
        id:4,
        icon:icon4,
        title:<FormattedMessage id='Manage fraud at scale' defaultMessage='Manage fraud at scale' />,
        text:<FormattedMessage id='home-controlFinances-text4' defaultMessage='Protect your business by detecting and responding to fraud without impacting real transactions.' />
    }
]

export const Data1 = [
    {
        icon: <HiShoppingCart />,
        id:1,
        title:<FormattedMessage defaultMessage='Sell More Online' id='sell-more-online' />,
        text:<FormattedMessage id='monetization-platform-text1' defaultMessage='The world’s largest independent mobile ad exchange, with unprecedented global reach' />,
    },
    {
        icon: <RiFocusLine />,
        id:2,
        title:<FormattedMessage defaultMessage='Go Live in Days' id='go-live-in-days' />,
        text:<FormattedMessage id='monetization-platform-text2' defaultMessage='Our extensive network of demand partners provides a massive variety of advertisers with one single integration' />,
    },
    {
        icon: <FaGlobeAmericas />,
        id:3,
        title:<FormattedMessage defaultMessage='Accept Global Payments' id='accept-global-payments' />,
        text:<FormattedMessage id='monetization-platform-text3' defaultMessage='We offer dynamic, real-time competition for every impression providing higher eCPMs and immediate monetization' />,
    },
    {
        icon: <RiPercentFill />,
        id:4,
        title:<FormattedMessage defaultMessage='Increase Channel Sales' id='increase-channel-sales' />,
        text:<FormattedMessage id='monetization-platform-text4' defaultMessage='The only integrated mobile monetization solution bringing mobile, native and programmatic together on a unified platform' />,
    },
    {
        icon: <IoMdPaper />,
        id:5,
        title:<FormattedMessage defaultMessage='Automate Billing and Renewals' id='automate-billing-and-renewals' />,
        text:<FormattedMessage id='monetization-platform-text5' defaultMessage='SPX creates a ‘super auction’ where the best available demand source is evaluated for every impression to maximize yield on an impression-by-impression basis.' />,
    },
    {
        icon: <RiPriceTag3Line />,
        id:6,
        title:<FormattedMessage defaultMessage='Optimize Your Commerce' id='optimize-your-commerce' />,
        text:<FormattedMessage id='monetization-platform-text6' defaultMessage='SPX offers publishers full pricing controls and built-in optimization automation.' />,
    },
]