import { FormattedMessage } from 'react-intl'

import icon1 from '../../../assets/shared/ourSolutions/icon1.svg'
import icon2 from '../../../assets/shared/ourSolutions/icon2.svg'
import icon3 from '../../../assets/shared/ourSolutions/icon3.svg'
import icon4 from '../../../assets/shared/ourSolutions/icon4.svg'
import icon5 from '../../../assets/shared/ourSolutions/icon5.svg'
import icon6 from '../../../assets/shared/ourSolutions/icon6.svg'

export const Data = [
    {
        cls:'cls1',
        id:1,
        mainTitle:<FormattedMessage id='ourSolution-main-title1' defaultMessage='Grow and Optimize Your Online Business, Whatever You Sell'/>,
        mainText:<FormattedMessage id='ourSolution-main-text1' defaultMessage='We simplify digital commerce so you can scale and innovate faster, globally'/>,
        to:'/',
        link:<FormattedMessage id='learn-more' defaultMessage='Learn more' />,
        items:[
            {
                icon:icon1,
                title:<FormattedMessage id='ourSolution-cards1-title1' defaultMessage='Software & SaaS'/>,
                text:<FormattedMessage id='ourSolution-cards1-text1' defaultMessage='Sell any model of software globally across every touchpoint while maximizing customer lifetime value.'/>,
            },
            {
                icon:icon2,
                title:<FormattedMessage id='ourSolution-cards1-title2' defaultMessage='Online Services'/>,
                text:<FormattedMessage id='ourSolution-cards1-text2' defaultMessage='Launch new online revenue streams, grow your customer lifetime value while easily scaling your operations.'/>,
            },
            {
                icon:icon3,
                title:<FormattedMessage id='ourSolution-cards1-title3' defaultMessage='Physical Goods'/>,
                text:<FormattedMessage id='ourSolution-cards1-text3' defaultMessage='Expand to new markets and accept payments online from all over the world, no matter where you are on the map.'/>,
            }
        ]
    },
    {
        cls:'cls2',
        id:2,
        mainTitle:<FormattedMessage id='ourSolution-main-title2' defaultMessage='Sell to Consumers and Businesses Anywhere in the World'/>,
        mainText:<FormattedMessage id='ourSolution-main-text2' defaultMessage='Have all operations - B2C, B2B, or mixed - unified in a single powerful commerce dashboard'/>,
        to:'/',
        link:<FormattedMessage id='learn-more' defaultMessage='Learn more' />,
        items:[
            {
                icon:icon4,
                title:<FormattedMessage id='ourSolution-cards2-title1' defaultMessage='B2B' />,
                text:<FormattedMessage id='ourSolution-cards2-text1' defaultMessage='Automate your sales processes and sell digital products to businesses via any model and any channel.'/>,
            },
            {
                icon:icon5,
                title:<FormattedMessage id='ourSolution-cards2-title2' defaultMessage='B2C' />,
                text:<FormattedMessage id='ourSolution-cards2-text2' defaultMessage='Sell digital and physical products and subscriptions to end consumers worldwide, in localized shopping experiences.' />,
            },
            {
                icon:icon6,
                title:<FormattedMessage id='ourSolution-cards2-title3' defaultMessage='B2Any'  />,
                text:<FormattedMessage id='ourSolution-cards2-text3' defaultMessage='Sell to any type of client, optimize B2Any global eCommerce sales, and maximize online channel revenues.' />,
            }
        ]
    },
    {
        cls:'cls2',
        id:3,
        mainTitle:<FormattedMessage id='ourSolution-main-title3' defaultMessage='Make Commerce Simpler, Across the Entire Business'/>,
        mainText:<FormattedMessage id='ourSolution-main-text3' defaultMessage='Add global commerce capabilities and expertise, instantly'/>,
        to:'/',
        link:<FormattedMessage id='learn-more' defaultMessage='Learn more' />,
        items:[
            {
                icon:icon4,
                title:<FormattedMessage id='ourSolution-cards2-title1' defaultMessage='B2B' />,
                text:<FormattedMessage id='ourSolution-cards2-text1' defaultMessage='Automate your sales processes and sell digital products to businesses via any model and any channel.'/>,
            },
            {
                icon:icon5,
                title:<FormattedMessage id='ourSolution-cards2-title2' defaultMessage='B2C' />,
                text:<FormattedMessage id='ourSolution-cards2-text2' defaultMessage='Sell digital and physical products and subscriptions to end consumers worldwide, in localized shopping experiences.' />,
            },
            {
                icon:icon6,
                title:<FormattedMessage id='ourSolution-cards2-title3' defaultMessage='B2Any'  />,
                text:<FormattedMessage id='ourSolution-cards2-text3' defaultMessage='Sell to any type of client, optimize B2Any global eCommerce sales, and maximize online channel revenues.' />,
            }
        ]
    }
]