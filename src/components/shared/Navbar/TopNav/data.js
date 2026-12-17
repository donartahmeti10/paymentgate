import { FormattedMessage } from 'react-intl'
import DevelopersMenu from './Megamenus/DevelopersMenu'
import PartnersMenu from './Megamenus/PartnersMenu'
import SupportMenu from './Megamenus/SupportMenu'


export const MainData = [
    {
        link:<FormattedMessage id='partners' defaultMessage='Partners' />,
        cls:'partners-link',
        to:'/',
        megamenu:<PartnersMenu />
    },
    {
        link:<FormattedMessage id='support' defaultMessage='Support' />,
        cls:'support-link',
        to:'/',
        megamenu:<SupportMenu />
    },
    {
        link:<FormattedMessage id='developers' defaultMessage='Developers' />,
        cls:'developers-link',
        to:'/',
        megamenu:<DevelopersMenu />
    },
    {
        link:<FormattedMessage id='contacts' defaultMessage='Contacts' />,
        cls:'contacts-link',
        to:'/'
    },
    {
        link:<FormattedMessage id='blog' defaultMessage='Blog' />,
        cls:'blog-link',
        to:'/'
    },
    {
        link:<FormattedMessage id='faqs' defaultMessage='FAQs' />,
        cls:'faqs-link',
        to:'/'
    }
]