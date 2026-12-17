import { FormattedMessage } from 'react-intl'

import profile1 from '../../../assets/shared/profile1.jpg'
import profile2 from '../../../assets/shared/profile2.jpg'
import profile3 from '../../../assets/shared/profile3.jpg'

import news1 from '../../../assets/shared/news1.jpg'
import news2 from '../../../assets/shared/news2.jpg'
import news3 from '../../../assets/shared/news3.jpg'

export const Data = [
    {
        id:1,
        img:news1,
        profile:profile1,
        category:<FormattedMessage id='new-developers-section' defaultMessage='New developers section' />,
        title:<FormattedMessage id='ourNews-card1-title' defaultMessage='4 Personal Issues That Can Keep Entrepreneurs From Success' />,
        text:<FormattedMessage id='ourNews-card1-text' defaultMessage='There’s no roadmap to success as an entrepreneur. No matter what other people tell you or how much you believe in a philosophy, it’s important for you to remember that success is highly personal.' />,
        name:'Ervina Herbert',
        day:20,
        month:<FormattedMessage id='jun' defaultMessage='Jun' />,
        year:2022,
        read:10
    },
    {
        id:2,
        img:news2,
        profile:profile2,
        category:<FormattedMessage id='working-remotely' defaultMessage='Working remotely' />,
        title:<FormattedMessage id='ourNews-card2-title' defaultMessage='Ambassador Builds Community So Freelancers Don’t Have To Go At It Alone' />,
        text:<FormattedMessage id='ourNews-card2-text' defaultMessage='There’s no roadmap to success as an entrepreneur. No matter what other people tell you or how much you believe in a philosophy, it’s important for you to remember that success is highly personal.' />,
        name:'Anthony Smith',
        day:20,
        month:<FormattedMessage id='jun' defaultMessage='Jun' />,
        year:2022,
        read:10
    },
    {
        id:3,
        img:news3,
        profile:profile3,
        category:<FormattedMessage id='new-developers-section' defaultMessage='New developers section' />,
        title:<FormattedMessage id='ourNews-card3-title' defaultMessage='4 Personal Issues That Can Keep Entrepreneurs From Success' />,
        text:<FormattedMessage id='ourNews-card3-text' defaultMessage='There’s no roadmap to success as an entrepreneur. No matter what other people tell you or how much you believe in a philosophy, it’s important for you to remember that success is highly personal.' />,
        name:'Kristina Channel',
        day:20,
        month:<FormattedMessage id='jun' defaultMessage='Jun' />,
        year:2022,
        read:10
    },
    {
        id:4,
        img:news1,
        profile:profile1,
        category:<FormattedMessage id='new-developers-section' defaultMessage='New developers section' />,
        title:<FormattedMessage id='ourNews-card1-title' defaultMessage='4 Personal Issues That Can Keep Entrepreneurs From Success' />,
        text:<FormattedMessage id='ourNews-card1-text' defaultMessage='There’s no roadmap to success as an entrepreneur. No matter what other people tell you or how much you believe in a philosophy, it’s important for you to remember that success is highly personal.' />,
        name:'Ervina Herbert',
        day:20,
        month:<FormattedMessage id='jun' defaultMessage='Jun' />,
        year:2022,
        read:10
    },
]
