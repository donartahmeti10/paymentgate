import { FormattedMessage } from 'react-intl'

import BusinessMenu from './Megamenus/BusinessMenu'
import CompanyMenu from './Megamenus/CompanyMenu'
import ProductsMenu from './Megamenus/ProductsMenu'
import ResourcesMenu from './Megamenus/ResourcesMenu'
import SolutionsMenu from './Megamenus/SolutionsMenu'

import solution1 from '../../../../assets/shared/navbar/solution1.svg'
import solution2 from '../../../../assets/shared/navbar/solution2.svg'
import solution3 from '../../../../assets/shared/navbar/solution3.svg'
import solution4 from '../../../../assets/shared/navbar/solution4.svg'
import solution5 from '../../../../assets/shared/navbar/solution5.svg'
import solution6 from '../../../../assets/shared/navbar/solution6.svg'
import solution7 from '../../../../assets/shared/navbar/solution7.svg'
import solution8 from '../../../../assets/shared/navbar/solution8.svg'
import solution9 from '../../../../assets/shared/navbar/solution9.svg'

import company1 from '../../../../assets/shared/navbar/company1.svg'
import company2 from '../../../../assets/shared/navbar/company2.svg'
import company3 from '../../../../assets/shared/navbar/company3.svg'
import company4 from '../../../../assets/shared/navbar/company4.svg'
import company5 from '../../../../assets/shared/navbar/company5.svg'
import company6 from '../../../../assets/shared/navbar/company6.svg'
import company7 from '../../../../assets/shared/navbar/company7.svg'
import company8 from '../../../../assets/shared/navbar/company8.svg'

import resource1 from '../../../../assets/shared/navbar/resource1.svg'
import resource2 from '../../../../assets/shared/navbar/resource2.svg'
import resource3 from '../../../../assets/shared/navbar/resource3.svg'
import resource4 from '../../../../assets/shared/navbar/resource4.svg'
import resource5 from '../../../../assets/shared/navbar/resource5.svg'
import resource6 from '../../../../assets/shared/navbar/resource6.svg'
import resource7 from '../../../../assets/shared/navbar/resource7.svg'
import resource8 from '../../../../assets/shared/navbar/resource8.svg'
import resource9 from '../../../../assets/shared/navbar/resource9.svg'
import resource10 from '../../../../assets/shared/navbar/resource10.svg'
import resource11 from '../../../../assets/shared/navbar/resource11.svg'
import resource12 from '../../../../assets/shared/navbar/resource12.svg'

import payments1 from '../../../../assets/shared/navbar/payments1.svg'
import payments2 from '../../../../assets/shared/navbar/payments2.svg'
import payments3 from '../../../../assets/shared/navbar/payments3.svg'
import payments4 from '../../../../assets/shared/navbar/payments4.svg'
import payments5 from '../../../../assets/shared/navbar/payments5.svg'
import payments6 from '../../../../assets/shared/navbar/payments6.svg'
import payments7 from '../../../../assets/shared/navbar/payments7.svg'
import payments8 from '../../../../assets/shared/navbar/payments8.svg'
import payments9 from '../../../../assets/shared/navbar/payments9.svg'
import payments10 from '../../../../assets/shared/navbar/payments10.svg'
import payments11 from '../../../../assets/shared/navbar/payments11.svg'
import payments12 from '../../../../assets/shared/navbar/payments12.svg'

import financial1 from '../../../../assets/shared/navbar/financial1.svg'
import financial2 from '../../../../assets/shared/navbar/financial2.svg'
import financial3 from '../../../../assets/shared/navbar/financial3.svg'
import financial4 from '../../../../assets/shared/navbar/financial4.svg'
import financial5 from '../../../../assets/shared/navbar/financial5.svg'
import financial6 from '../../../../assets/shared/navbar/financial6.svg'
import financial7 from '../../../../assets/shared/navbar/financial7.svg'
import financial8 from '../../../../assets/shared/navbar/financial8.svg'

import businessoperations1 from '../../../../assets/shared/navbar/businessoperations1.svg'
import businessoperations2 from '../../../../assets/shared/navbar/businessoperations2.svg'
import businessoperations3 from '../../../../assets/shared/navbar/businessoperations3.svg'
import businessoperations4 from '../../../../assets/shared/navbar/businessoperations4.svg'
import businessoperations5 from '../../../../assets/shared/navbar/businessoperations5.svg'
import businessoperations6 from '../../../../assets/shared/navbar/businessoperations6.svg'
import businessoperations7 from '../../../../assets/shared/navbar/businessoperations7.svg'
import businessoperations8 from '../../../../assets/shared/navbar/businessoperations8.svg'
import businessoperations9 from '../../../../assets/shared/navbar/businessoperations9.svg'
import businessoperations10 from '../../../../assets/shared/navbar/businessoperations10.svg'
import businessoperations11 from '../../../../assets/shared/navbar/businessoperations11.svg'
import businessoperations12 from '../../../../assets/shared/navbar/businessoperations12.svg'

import toolbox1 from '../../../../assets/shared/navbar/toolbox1.svg'
import toolbox2 from '../../../../assets/shared/navbar/toolbox2.svg'
import toolbox3 from '../../../../assets/shared/navbar/toolbox3.svg'
import toolbox4 from '../../../../assets/shared/navbar/toolbox4.svg'
import toolbox5 from '../../../../assets/shared/navbar/toolbox5.svg'
import toolbox6 from '../../../../assets/shared/navbar/toolbox6.svg'
import toolbox7 from '../../../../assets/shared/navbar/toolbox7.svg'
import toolbox8 from '../../../../assets/shared/navbar/toolbox8.svg'
import toolbox9 from '../../../../assets/shared/navbar/toolbox9.svg'
import toolbox10 from '../../../../assets/shared/navbar/toolbox10.svg'
import toolbox11 from '../../../../assets/shared/navbar/toolbox11.svg'
import toolbox12 from '../../../../assets/shared/navbar/toolbox12.svg'

import api1 from '../../../../assets/shared/navbar/api1.svg'
import api2 from '../../../../assets/shared/navbar/api2.svg'
import api3 from '../../../../assets/shared/navbar/api3.svg'
import api4 from '../../../../assets/shared/navbar/api4.svg'
import api5 from '../../../../assets/shared/navbar/api5.svg'
import api6 from '../../../../assets/shared/navbar/api6.svg'
import api7 from '../../../../assets/shared/navbar/api7.svg'
import api8 from '../../../../assets/shared/navbar/api8.svg'

import monetization1 from '../../../../assets/shared/navbar/monetization1.svg'
import monetization2 from '../../../../assets/shared/navbar/monetization2.svg'
import monetization3 from '../../../../assets/shared/navbar/monetization3.svg'
import monetization4 from '../../../../assets/shared/navbar/monetization4.svg'
import monetization5 from '../../../../assets/shared/navbar/monetization5.svg'
import monetization6 from '../../../../assets/shared/navbar/monetization6.svg'

import ecommerce1 from '../../../../assets/shared/navbar/ecommerce1.svg'
import ecommerce2 from '../../../../assets/shared/navbar/ecommerce2.svg'
import ecommerce3 from '../../../../assets/shared/navbar/ecommerce3.svg'
import ecommerce4 from '../../../../assets/shared/navbar/ecommerce4.svg'
import ecommerce5 from '../../../../assets/shared/navbar/ecommerce5.svg'
import ecommerce6 from '../../../../assets/shared/navbar/ecommerce6.svg'
import ecommerce7 from '../../../../assets/shared/navbar/ecommerce7.svg'
import ecommerce8 from '../../../../assets/shared/navbar/ecommerce8.svg'

export const ProductsData1 = [
    {
        category: <FormattedMessage id='payments' defaultMessage='Payments' />,
        categoryId: 'payments',
        to1: '/',
        links:[
            {
                id: 1,
                icon: payments1,
                title: <FormattedMessage id='paymentgate-payments' defaultMessage='Paymentgate Payments' />,
                text: <FormattedMessage id='products-tab1-text1' defaultMessage='Online Payments' />,
                to: '/'
            },
            {
                id: 2,
                icon: payments2,
                title: <FormattedMessage id='paymentgate-tasks' defaultMessage='Paymentgate Tasks' />,
                text: <FormattedMessage id='products-tab1-text2' defaultMessage='We Monetize Your Work' />,
                to: '/'
            },
            {
                id: 3,
                icon: payments3,
                title: <FormattedMessage id='paymentgate-billing' defaultMessage='Paymentgate Billing' />,
                text: <FormattedMessage id='products-tab1-text31' defaultMessage='Sell Where And How You Want With Our Flexible And Scalable Platform' />,
                to: '/'
            },
            {
                id: 4,
                icon: payments4,
                title: <FormattedMessage id='paymentgate-checkout' defaultMessage='Paymentgate Checkout' />,
                text: <FormattedMessage id='products-tab1-text4' defaultMessage='Pre-Built Payments Page' />,
                to: '/'
            },
            {
                id: 5,
                icon: payments5,
                title: <FormattedMessage id='paymentgate-accounts-payable' defaultMessage='Paymentgate Accounts Payable' />,
                text: <FormattedMessage id='products-tab1-text5' defaultMessage='Pay Or Get Paid For Work. Get Advanced Reports, Stats, Metrics, Milestones.' />,
                to: '/'
            },
            {
                id: 6,
                icon: payments6,
                title: <FormattedMessage id='paymentgate-processing' defaultMessage='Paymentgate Processing' />,
                text: <FormattedMessage id='products-tab1-text6' defaultMessage='Start Accepting Card Payments' />,
                to: '/'
            },
            {
                id: 7,
                icon: payments7,
                title: <FormattedMessage id='paymentgate-Affiliate' defaultMessage='Paymentgate Affiliate' />,
                text: <FormattedMessage id='products-tab1-text7' defaultMessage='Find And Explore Affiliates For 
                Your Business' />,
                to: '/'
            },
            {
                id: 8,
                icon: payments8,
                title: <FormattedMessage id='paymrentgate-project-backing' defaultMessage='Paymrentgate Project Backing' />,
                text: <FormattedMessage id='products-tab1-text8' defaultMessage='Set Up With Terms Designed For Tech Startups.' />,
                to: '/'
            },
            {
                id: 9,
                icon: payments9,
                title: <FormattedMessage id='paymentgate-shop' defaultMessage='Paymentgate Shop' />,
                text: <FormattedMessage id='products-tab1-text9' defaultMessage='Create A Shop Within Seconds' />,
                to: '/'
            },
            {
                id: 10,
                icon: payments10,
                title: <FormattedMessage id='paymentgate-links' defaultMessage='Paymentgate Links' />,
                text: <FormattedMessage id='products-tab1-text10' defaultMessage='No-Code Payments' />,
                to: '/'
            },
            {
                id: 11,
                icon: payments11,
                title: <FormattedMessage id='paymentgate-creators' defaultMessage='Paymentgate Creators' />,
                text: <FormattedMessage id='products-tab1-text11' defaultMessage='Create And Get Paid, Monetize Your Work In Simple Steps.' />,
                to: '/'
            },
            {
                id: 12,
                icon: payments12,
                title: <FormattedMessage id='paymentgate-escrow' defaultMessage='Paymentgate Escrow' />,
                text: <FormattedMessage id='products-tab1-text12' defaultMessage='We Offer Escrow Payment Service For Various Services.' />,
                to: '/'
            }
        ]
    },
    {
        category: <FormattedMessage id='financial-services' defaultMessage='Financial services' />,
        categoryId: 'financial-services',
        to1: '/',
        sliderTo: '/',
        links:[
            {
                id: 13,
                icon: financial1,
                title: <FormattedMessage id='corporate-card ' defaultMessage='Corporate Card ' />,
                text: <FormattedMessage id='products-tab2-text1' defaultMessage='Spend Management' />,
                to: '/'
            },
            {
                id: 14,
                icon: financial2,
                title: <FormattedMessage id='crowd-funding' defaultMessage='Crowd Funding' />,
                text: <FormattedMessage id='products-tab2-text2' defaultMessage='Raise Funds' />,
                to: '/'
            },
            {
                id: 15,
                icon: financial3,
                title: <FormattedMessage id='capital' defaultMessage='Capital' />,
                text: <FormattedMessage id='products-tab2-text3' defaultMessage='Business Financing' />,
                to: '/'
            },
            {
                id: 16,
                icon: financial4,
                title: <FormattedMessage id='transaction-fees' defaultMessage='Transaction Fees' />,
                text: <FormattedMessage id='products-tab2-text4' defaultMessage='Business Financing' />,
                to: '/'
            },
            {
                id: 17,
                icon: financial5,
                title: <FormattedMessage id='Iissuing' defaultMessage='Issuing' />,
                text: <FormattedMessage id='products-tab2-text5' defaultMessage='Card Creation' />,
                to: '/'
            },
            {
                id: 18,
                icon: financial6,
                title: <FormattedMessage id='payment-methods' defaultMessage='Payment Methods' />,
                text: <FormattedMessage id='products-tab2-text6' defaultMessage='Card Creation' />,
                to: '/'
            },
            {
                id: 19,
                icon: financial7,
                title: <FormattedMessage id='treasury' defaultMessage='Treasury' />,
                text: <FormattedMessage id='products-tab2-text7' defaultMessage='Banking-As-A-Service' />,
                to: '/'
            },
            {
                id: 20,
                icon: financial8,
                title: <FormattedMessage id='reports' defaultMessage='Reports' />,
                text: <FormattedMessage id='products-tab2-text8' defaultMessage='Get Details For Every Payment' />,
                to: '/'
            },
        ],
        slider:[
            {
                id: 'products-slider2-item1',
                title:<FormattedMessage id='products-slider2-title1' defaultMessage='Streamline in-person payments with recent Stripe Terminal upgrades' />,
                text:<FormattedMessage id='products-slider2-text1' defaultMessage='When we launched Stripe Terminal, our in-person checkout solution, our goal was to help our users deliver seamless commerce experiences across online and offline channels. In the four years since, we’ve been continuously working on improvements to help businesses better serve their customers.' />,
            },
            {
                id: 'products-slider2-item2',
                title:<FormattedMessage id='products-slider2-title2' defaultMessage='Streamline in-person payments with recent Stripe Terminal upgrades' />,
                text:<FormattedMessage id='products-slider2-text2' defaultMessage='When we launched Stripe Terminal, our in-person checkout solution, our goal was to help our users deliver seamless commerce experiences across online and offline channels. In the four years since, we’ve been continuously working on improvements to help businesses better serve their customers.' />,
            },
        ]
    },
    {
        category: <FormattedMessage id='business-operations' defaultMessage='Business operations' />,
        categoryId: 'business-operations',
        to1: '/',
        links:[
            {
                id: 21,
                icon: businessoperations1,
                title: <FormattedMessage id='secure-payments' defaultMessage='Secure Payments' />,
                text: <FormattedMessage id='products-tab3-text1' defaultMessage='Fraud & Risk Management' />,
                to: '/'
            },
            {
                id: 22,
                icon: businessoperations2,
                title: <FormattedMessage id='paymentgate-climate' defaultMessage='Paymentgate Climate' />,
                text: <FormattedMessage id='products-tab3-text2' defaultMessage='Carbon Removal' />,
                to: '/'
            },
            {
                id: 23,
                icon: businessoperations3,
                title: <FormattedMessage id='financial-connections' defaultMessage='Financial Connections' />,
                text: <FormattedMessage id='products-tab3-text3' defaultMessage='Linked Financial Account Data' />,
                to: '/'
            },
            {
                id: 24,
                icon: businessoperations4,
                title: <FormattedMessage id='data-pipeline' defaultMessage='Data Pipeline' />,
                text: <FormattedMessage id='products-tab3-text4' defaultMessage='Data Warehouse Sync' />,
                to: '/'
            },
            {
                id: 25,
                icon: businessoperations5,
                title: <FormattedMessage id='tax' defaultMessage='Tax' />,
                text: <FormattedMessage id='products-tab3-text5' defaultMessage='Sales Tax & Vat Automation' />,
                to: '/'
            },
            {
                id: 26,
                icon: businessoperations6,
                title: <FormattedMessage id='paymentgate-&-eCommerce' defaultMessage='Paymentgate & eCommerce' />,
                text: <FormattedMessage id='products-tab3-text6' defaultMessage='Highly Localized Payment Experience' />,
                to: '/'
            },
            {
                id: 27,
                icon: businessoperations7,
                title: <FormattedMessage id='reports' defaultMessage='Reports' />,
                text: <FormattedMessage id='products-tab3-text7' defaultMessage='Custom Reports' />,
                to: '/'
            },
            {
                id: 28,
                icon: businessoperations8,
                title: <FormattedMessage id='identity' defaultMessage='Identity' />,
                text: <FormattedMessage id='products-tab3-text8' defaultMessage='Online Identity Verification' />,
                to: '/'
            },
            {
                id: 29,
                icon: businessoperations9,
                title: <FormattedMessage id='paymentgate-&-fintech' defaultMessage='Paymentgate & Fintech' />,
                text: <FormattedMessage id='products-tab3-text9' defaultMessage='Boosts Payment Performance' />,
                to: '/'
            },
            {
                id: 30,
                icon: businessoperations10,
                title: <FormattedMessage id='paymentgate-globe' defaultMessage='Paymentgate Globe' />,
                text: <FormattedMessage id='products-tab3-text10' defaultMessage='Startup Incorporation' />,
                to: '/'
            },
            {
                id: 31,
                icon: businessoperations11,
                title: <FormattedMessage id='revenue-recognition' defaultMessage='Revenue Recognition' />,
                text: <FormattedMessage id='products-tab3-text11' defaultMessage='Accounting Automation' />,
                to: '/'
            },
            {
                id: 32,
                icon: businessoperations12,
                title: <FormattedMessage id='paymentgate-&-gaming' defaultMessage='Paymentgate & Gaming' />,
                text: <FormattedMessage id='products-tab3-text12' defaultMessage='Platform-Based Businesses' />,
                to: '/'
            }
        ]
    },
    {
        category: <FormattedMessage id='toolbox' defaultMessage='Toolbox' />,
        categoryId: 'toolbox',
        to1: '/',
        links:[
            {
                id: 33,
                icon: toolbox1,
                title: <FormattedMessage id='measure-performance' defaultMessage='Measure performance' />,
                text: <FormattedMessage id='products-tab4-text1' defaultMessage='Real-Time Performance Tracking' />,
                to: '/'
            },
            {
                id: 34,
                icon: toolbox2,
                title: <FormattedMessage id='payment-history' defaultMessage='Payment History' />,
                text: <FormattedMessage id='products-tab4-text2' defaultMessage='Payments, Transaction History' />,
                to: '/'
            },
            {
                id: 35,
                icon: toolbox3,
                title: <FormattedMessage id='global-acquiring' defaultMessage='Global Acquiring' />,
                text: <FormattedMessage id='products-tab4-text3' defaultMessage='Real-Time Performance Tracking' />,
                to: '/'
            },
            {
                id: 36,
                icon: toolbox4,
                title: <FormattedMessage id='manage-your-growth' defaultMessage='Manage your growth' />,
                text: <FormattedMessage id='products-tab4-text4' defaultMessage='Growth Management' />,
                to: '/'
            },
            {
                id: 37,
                icon: toolbox5,
                title: <FormattedMessage id='paymentslist' defaultMessage='Paymentslist' />,
                text: <FormattedMessage id='products-tab4-text5' defaultMessage='All Payment Lists' />,
                to: '/'
            },
            {
                id: 38,
                icon: toolbox6,
                title: <FormattedMessage id='paymentgate-widgets' defaultMessage='Paymentgate Widgets' />,
                text: <FormattedMessage id='products-tab4-text6' defaultMessage='Check All Widgets' />,
                to: '/'
            },
            {
                id: 39,
                icon: toolbox7,
                title: <FormattedMessage id='grow-together' defaultMessage='Grow together' />,
                text: <FormattedMessage id='products-tab4-text7' defaultMessage="Let's Grow Together" />,
                to: '/'
            },
            {
                id: 40,
                icon: toolbox8,
                title: <FormattedMessage id='fraud-detection' defaultMessage='Fraud Detection' />,
                text: <FormattedMessage id='products-tab4-text8' defaultMessage='Secure Payments' />,
                to: '/'
            },
            {
                id: 41,
                icon: toolbox9,
                title: <FormattedMessage id='payments-monitoring' defaultMessage='Payments Monitoring' />,
                text: <FormattedMessage id='products-tab4-text9' defaultMessage='Monitor Payments' />,
                to: '/'
            },
            {
                id: 42,
                icon: toolbox10,
                title: <FormattedMessage id='customer-self-service' defaultMessage='Customer Self-Service' />,
                text: <FormattedMessage id='products-tab4-text10' defaultMessage='Self-Service' />,
                to: '/'
            },
            {
                id: 43,
                icon: toolbox11,
                title: <FormattedMessage id='subscription' defaultMessage='Subscription' />,
                text: <FormattedMessage id='products-tab4-text11' defaultMessage='Subscribe To Paymentgate' />,
                to: '/'
            },
            {
                id: 44,
                icon: toolbox12,
                title: <FormattedMessage id='mobile-payments' defaultMessage='Mobile Payments' />,
                text: <FormattedMessage id='products-tab4-text12' defaultMessage='Pay Via Mobile' />,
                to: '/'
            },
        ]
    },
    {
        category: <FormattedMessage id='apis-&-integrations' defaultMessage='APIs & integrations' />,
        categoryId: 'apis-integrations',
        to1: '/',
        sliderTo: '/',
        links:[
            {
                id: 45,
                icon: api1,
                title: <FormattedMessage id='up-for-success' defaultMessage='Up For Success' />,
                text: <FormattedMessage id='products-tab5-text1' defaultMessage='We Work To Set You Up For Success' />,
                to: '/'
            },
            {
                id: 46,
                icon: api2,
                title: <FormattedMessage id='api-reference' defaultMessage='API Reference' />,
                text: <FormattedMessage id='products-tab5-text2' defaultMessage='API Specifications' />,
                to: '/'
            },
            {
                id: 47,
                icon: api3,
                title: <FormattedMessage id='3rd-party-integrations' defaultMessage='3rd party integrations' />,
                text: <FormattedMessage id='products-tab5-text3' defaultMessage='3Rd Party Integrations' />,
                to: '/'
            },
            {
                id: 48,
                icon: api4,
                title: <FormattedMessage id='authentication' defaultMessage='Authentication' />,
                text: <FormattedMessage id='products-tab5-text4' defaultMessage='Access Keys Or Secret API Keys' />,
                to: '/'
            },
            {
                id: 49,
                icon: api5,
                title: <FormattedMessage id='centralized-customer-and-product-database' defaultMessage='Centralized Customer and Product Database' />,
                text: <FormattedMessage id='products-tab5-text5' defaultMessage="Let's Grow" />,
                to: '/'
            },
            {
                id: 50,
                icon: api6,
                title: <FormattedMessage id='apiSecret-key' defaultMessage='ApiSecret Key' />,
                text: <FormattedMessage id='products-tab5-text6' defaultMessage='API Key In The Authorization Header' />,
                to: '/'
            },
            {
                id: 51,
                icon: api7,
                title: <FormattedMessage id='connecting-the-dots' defaultMessage='Connecting the dots' />,
                text: <FormattedMessage id='products-tab5-text7' defaultMessage='Connecting The Dots' />,
                to: '/'
            },
            {
                id: 52,
                icon: api8,
                title: <FormattedMessage id='request-payment-or-payout' defaultMessage='Request Payment Or Payout' />,
                text: <FormattedMessage id='products-tab5-text8' defaultMessage='Send A Payment Or Payout' />,
                to: '/'
            }
        ],
        slider:[
            {
                id: 'products-slider5-item1',
                title:<FormattedMessage id='products-slider5-title1' defaultMessage='See the potential revenue uplift you could gain by selling online with Paymentgate' />,
                text:<FormattedMessage id='products-slider5-text1' defaultMessage="With the flurry of work to comply with SCA requirements in the rear view mirror, it's time for businesses to focus on evolving and optimizing their authentication strategy, and in 2022, the stakes are high" />,
            },
            {
                id: 'products-slider5-item2',
                title:<FormattedMessage id='products-slider5-title1' defaultMessage='See the potential revenue uplift you could gain by selling online with Paymentgate' />,
                text:<FormattedMessage id='products-slider5-text1' defaultMessage="With the flurry of work to comply with SCA requirements in the rear view mirror, it's time for businesses to focus on evolving and optimizing their authentication strategy, and in 2022, the stakes are high" />,
            },
        ]
    },
    {
        category: <FormattedMessage id='monetization-platform' defaultMessage='Monetization platform' />,
        categoryId: 'monetization-platform',
        to1: '/',
        sliderTo: '/',
        links:[
            {
                id: 53,
                icon: monetization1,
                title: <FormattedMessage id='global-payments' defaultMessage='Global Payments' />,
                text: <FormattedMessage id='products-tab6-text1' defaultMessage=' Secure, Localized Buying Experience' />,
                to: '/'
            },
            {
                id: 54,
                icon: monetization2,
                title: <FormattedMessage id='global-tax-&-financial-services' defaultMessage='Global Tax & Financial Services' />,
                text: <FormattedMessage id='products-tab6-text2' defaultMessage='Cale Your Business Without Risk' />,
                to: '/'
            },
            {
                id: 55,
                icon: monetization3,
                title: <FormattedMessage id='digital-commerce' defaultMessage='Digital Commerce' />,
                text: <FormattedMessage id='products-tab6-text3' defaultMessage='The Ultimate Checkout Experience' />,
                to: '/'
            },
            {
                id: 56,
                icon: monetization4,
                title: <FormattedMessage id='risk-management-&-compliance' defaultMessage='Risk Management & Compliance' />,
                text: <FormattedMessage id='products-tab6-text4' defaultMessage='We Protect You Against Payment Fraud' />,
                to: '/'
            },
            {
                id: 57,
                icon: monetization5,
                title: <FormattedMessage id='subscription-billing' defaultMessage='Subscription Billing' />,
                text: <FormattedMessage id='products-tab6-text5' defaultMessage='Subscription Billing Made Simple' />,
                to: '/'
            },
            {
                id: 58,
                icon: monetization6,
                title: <FormattedMessage id='reporting-&-analytics' defaultMessage='Reporting & Analytics' />,
                text: <FormattedMessage id='products-tab6-text6' defaultMessage='Accelerate Your Business Insights' />,
                to: '/'
            }
            
        ],
        slider:[
            {
                id: 'products-slider6-item1',
                title:<FormattedMessage id='products-slider6-title1' defaultMessage='The next generation of authentication' />,
                text:<FormattedMessage id='products-slider6-text1' defaultMessage="With the flurry of work to comply with SCA requirements in the rear view mirror, it's time for businesses to focus on evolving and optimizing their authentication strategy, and in 2022, the stakes are high." />,
            },
            {
                id: 'products-slider6-item2',
                title:<FormattedMessage id='products-slider6-title2' defaultMessage='The next generation of authentication' />,
                text:<FormattedMessage id='products-slider6-text2' defaultMessage="With the flurry of work to comply with SCA requirements in the rear view mirror, it's time for businesses to focus on evolving and optimizing their authentication strategy, and in 2022, the stakes are high." />,
            },
        ]
    },
    {
        category: <FormattedMessage id='ecommerce' defaultMessage='Ecommerce' />,
        categoryId: 'ecommerce',
        to1: '/',
        sliderTo: '/',
        links:[
            {
                id: 59,
                icon: ecommerce1,
                title: <FormattedMessage id='B2B' defaultMessage='B2B' />,
                text: <FormattedMessage id='products-tab7-text1' defaultMessage='Sell B2B Digital Products' />,
                to: '/'
            },
            {
                id: 60,
                icon: ecommerce2,
                title: <FormattedMessage id='global-tax-&-financial-services' defaultMessage='Global Tax & Financial Services' />,
                text: <FormattedMessage id='products-tab7-text2' defaultMessage='Cale Your Business Without Risk' />,
                to: '/'
            },
            {
                id: 61,
                icon: ecommerce3,
                title: <FormattedMessage id='B2C' defaultMessage='B2C' />,
                text: <FormattedMessage id='products-tab7-text3' defaultMessage='Sell Digital And Physical Products' />,
                to: '/'
            },
            {
                id: 62,
                icon: ecommerce4,
                title: <FormattedMessage id='merchant-&-shopper-services' defaultMessage='Merchant & Shopper Services' />,
                text: <FormattedMessage id='products-tab7-text4' defaultMessage='He Support You And Your Customers Need' />,
                to: '/'
            },
            {
                id: 63,
                icon: ecommerce5,
                title: <FormattedMessage id='B2Any' defaultMessage='B2Any' />,
                text: <FormattedMessage id='products-tab7-text5' defaultMessage='Optimize B2any Global Ecommerce Sales' />,
                to: '/'
            },
            {
                id: 64,
                icon: ecommerce6,
                title: <FormattedMessage id='shop' defaultMessage='Shop' />,
                text: <FormattedMessage id='products-tab7-text6' defaultMessage='Create Shop Instantly' />,
                to: '/'
            },
            {
                id: 65,
                icon: ecommerce7,
                title: <FormattedMessage id='B2B-commerce' defaultMessage='B2B Commerce' />,
                text: <FormattedMessage id='products-tab7-text7' defaultMessage='Our All-In-One Solution' />,
                to: '/'
            },
            {
                id: 66,
                icon: ecommerce8,
                title: <FormattedMessage id='gates' defaultMessage='Gates' />,
                text: <FormattedMessage id='products-tab7-text8' defaultMessage='Optimize B2any Global Ecommerce Sales' />,
                to: '/'
            }
        ],
        slider:[
            {
                id: 'products-slider7-item1',
                title:<FormattedMessage id='products-slider7-title1' defaultMessage='The next generation of authentication' />,
                text:<FormattedMessage id='products-slider7-text1' defaultMessage="With the flurry of work to comply with SCA requirements in the rear view mirror, it's time for businesses to focus on evolving and optimizing their authentication strategy, and in 2022, the stakes are high." />,
            },
            {
                id: 'products-slider7-item2',
                title:<FormattedMessage id='products-slider7-title1' defaultMessage='The next generation of authentication' />,
                text:<FormattedMessage id='products-slider7-text1' defaultMessage="With the flurry of work to comply with SCA requirements in the rear view mirror, it's time for businesses to focus on evolving and optimizing their authentication strategy, and in 2022, the stakes are high." />,
            },
        ]
    }
]


export const ResourcesData1 = [
    {
        category: <FormattedMessage id='resources' defaultMessage='Resources' />,
        categoryId: 'resources',
        to1: '/',
        links:[
            {
                id: 1,
                icon: resource1,
                title: <FormattedMessage id='resource-overview' defaultMessage='Resource Overview' />,
                to: '/'
            },
            {
                id: 2,
                icon: resource2,
                title: <FormattedMessage id='case-studies' defaultMessage='Case Studies' />,
                to: '/'
            },
            {
                id: 3,
                icon: resource3,
                title: <FormattedMessage id='life-at-paymentgate' defaultMessage='Life At Paymentgate' />,
                to: '/'
            },
            {
                id: 4,
                icon: resource4,
                title: <FormattedMessage id='documentation' defaultMessage='Documentation' />,
                to: '/'
            },
            {
                id: 5,
                icon: resource5,
                title: <FormattedMessage id='eBook-&-guides' defaultMessage='eBook & Guides' />,
                to: '/'
            },
            {
                id: 6,
                icon: resource6,
                title: <FormattedMessage id='open-positions' defaultMessage='Open positions' />,
                to: '/'
            },
            {
                id: 7,
                icon: resource7,
                title: <FormattedMessage id='api-reference' defaultMessage='API Reference' />,
                to: '/'
            },
            {
                id: 8,
                icon: resource8,
                title: <FormattedMessage id='webinars' defaultMessage='Webinars' />,
                to: '/'
            },
            {
                id: 9,
                icon: resource9,
                title: <FormattedMessage id='diversity-&-inclusion' defaultMessage='Diversity & inclusion' />,
                to: '/'
            },
            {
                id: 10,
                icon: resource10,
                title: <FormattedMessage id='partnerize-program' defaultMessage='Partnerize Program' />,
                to: '/'
            },
            {
                id: 11,
                icon: resource11,
                title: <FormattedMessage id='latest-product-releases' defaultMessage='Latest Product Releases' />,
                to: '/'
            },
            {
                id: 12,
                icon: resource12,
                title: <FormattedMessage id='support' defaultMessage='Support' />,
                to: '/'
            },
        ]
    }
]

export const CompanyData2 = [
    {
        category: <FormattedMessage id='pricing' defaultMessage='Pricing' />,
        id:'pricing',
        links:[
            {
                link:<FormattedMessage id='companyMenu2-link1' defaultMessage='Transparent pricing for all businesses' />,
                to:'/',
                id:1
            },
        ]
    },
    {
        category: <FormattedMessage id='partner-ecosystem' defaultMessage='Partner Ecosystem' />,
        id:'partner-ecosystem',
        links:[
            {
                link:<FormattedMessage id='companyMenu2-link2' defaultMessage='Platforms and integrators supported by Paymentgate' />,
                to:'/',
                id:2
            },
        ]
    },
    {
        category: <FormattedMessage id='affiliates-&-partners' defaultMessage='Affiliates & Partners' />,
        id:'affiliates-&-partners',
        links:[
            {
                link:<FormattedMessage id='companyMenu2-link3' defaultMessage='We have countless oppurtunities waiting for you' />,
                to:'/',
                id:3
            },
        ]
    },
    {
        category: <FormattedMessage id='company' defaultMessage='Company' />,
        id:'company',
        links:[
            {
                link:<FormattedMessage id='companyMenu2-link4' defaultMessage='Why Paymentgate' />,
                to:'/',
                id:4
            },
            {
                link:<FormattedMessage id='companyMenu2-link5' defaultMessage='Developers API' />,
                to:'/',
                id:5
            },
            {
                link:<FormattedMessage id='companyMenu2-link6' defaultMessage='Marketplace' />,
                to:'/',
                id:6
            },
            {
                link:<FormattedMessage id='companyMenu2-link7' defaultMessage='Help & Support' />,
                to:'/',
                id:7
            },
            {
                link:<FormattedMessage id='companyMenu2-link8' defaultMessage='All Products' />,
                to:'/',
                id:8
            }
        ]
    }
]
export const CompanyData1 = [
    {
        category: <FormattedMessage id='about-us' defaultMessage='About us' />,
        categoryId: 'about-us',
        to1: '/',
        links:[
            {
                id: 1,
                icon: company1,
                title: <FormattedMessage id='our-mission' defaultMessage='Our Mission' />,
                text: <FormattedMessage id='companyMenu-link1' defaultMessage='Helping Your Business Thrive' />,
                to: '/'
            },
            {
                id: 2,
                icon: company2,
                title: <FormattedMessage id='contact-us' defaultMessage='Contact Us' />,
                text: <FormattedMessage id='companyMenu-link2' defaultMessage='Contact Us Now!' />,
                to: '/'
            },
            {
                id: 3,
                icon: company3,
                title: <FormattedMessage id='our-customers' defaultMessage='Our customers' />,
                text: <FormattedMessage id='companyMenu-link3' defaultMessage='Meaningful Partnerships' />,
                to: '/'
            },
            {
                id: 4,
                icon: company4,
                title: <FormattedMessage id='our-locations' defaultMessage='Our locations' />,
                text: <FormattedMessage id='companyMenu-link4' defaultMessage='Find Our Offices Worldwide' />,
                to: '/'
            },
            {
                id: 5,
                icon: company5,
                title: <FormattedMessage id='leadership' defaultMessage='Leadership' />,
                text: <FormattedMessage id='companyMenu-link5' defaultMessage='Leadership Team' />,
                to: '/'
            },
            {
                id: 6,
                icon: company6,
                title: <FormattedMessage id='our-partners' defaultMessage='Our Partners' />,
                text: <FormattedMessage id='companyMenu-link6' defaultMessage='Become A Partner' />,
                to: '/'
            },
            {
                id: 7,
                icon: company7,
                title: <FormattedMessage id='newsroom' defaultMessage='Newsroom' />,
                text: <FormattedMessage id='companyMenu-link7' defaultMessage='Latest Press Releases ' />,
                to: '/'
            },
            {
                id: 8,
                icon: company8,
                title: <FormattedMessage id='how-we-work?' defaultMessage='How we work?' />,
                text: <FormattedMessage id='companyMenu-link8' defaultMessage='Learn More About Us ' />,
                to: '/'
            }
        ]
    }
]

export const SolutionData2 = [
    {
        id:1,
        title: <FormattedMessage id='solutionMenu-slider-title1' defaultMessage='How do M&S and Microsoft balance risk and reward?' />,
        text: <FormattedMessage id='solutionMenu-slider-text1' defaultMessage='For some businesses, becoming Strong Customer Authentication (SCA) compliant has simply been a hurdle they needed to overcome. ' />,
    },
    {
        id:2,
        title: <FormattedMessage id='solutionMenu-slider-title2' defaultMessage='How do M&S and Microsoft balance risk and reward?' />,
        text: <FormattedMessage id='solutionMenu-slider-text2' defaultMessage='For some businesses, becoming Strong Customer Authentication (SCA) compliant has simply been a hurdle they needed to overcome. ' />,
    },
    {
        id:3,
        title: <FormattedMessage id='solutionMenu-slider-title3' defaultMessage='How do M&S and Microsoft balance risk and reward?' />,
        text: <FormattedMessage id='solutionMenu-slider-text3' defaultMessage='For some businesses, becoming Strong Customer Authentication (SCA) compliant has simply been a hurdle they needed to overcome. ' />,
    }
]

export const SolutionData1 = [
    {
        category: <FormattedMessage id='by-business-type' defaultMessage='By business type' />,
        categoryId: 'by-business-type',
        to1: '/',
        links:[
            {
                id: 1,
                icon: solution1,
                title: <FormattedMessage id='software-&-saas' defaultMessage='Software & Saas' />,
                text: <FormattedMessage id='solutionMenu-link1' defaultMessage='Sell Software And Saas Online' />,
                to: '/'
            },
            {
                id: 2,
                icon: solution2,
                title: <FormattedMessage id='online-services' defaultMessage='Online Services' />,
                text: <FormattedMessage id='solutionMenu-link2' defaultMessage='Sell Digital Products Online' />,
                to: '/'
            },
            {
                id: 3,
                icon: solution3,
                title: <FormattedMessage id='physical-goods' defaultMessage='Physical Goods' />,
                text: <FormattedMessage id='solutionMenu-link3' defaultMessage='Sell Physical Products Online' />,
                to: '/'
            }
        ]
    },
    {
        category: <FormattedMessage id='by-role' defaultMessage='By role' />,
        categoryId: 'by-role',
        to1: '/',
        links:[
            {
                id: 4,
                icon: solution4,
                title: <FormattedMessage id='executive/owner' defaultMessage='Executive / Owner' />,
                to: '/'
            },
            {
                id: 5,
                icon: solution5,
                title: <FormattedMessage id='payments-director' defaultMessage='Payments Director' />,
                to: '/'
            },
            {
                id: 6,
                icon: solution6,
                title: <FormattedMessage id='finance' defaultMessage='Finance' />,
                to: '/'
            },
            {
                id: 7,
                icon: solution7,
                title: <FormattedMessage id='ecommerce-manager' defaultMessage='eCommerce Manager' />,
                to: '/'
            },
            {
                id: 8,
                icon: solution8,
                title: <FormattedMessage id='sales-&-marketing' defaultMessage='Sales & Marketing' />,
                to: '/'
            },
            {
                id: 9,
                icon: solution9,
                title: <FormattedMessage id='developers-and-it' defaultMessage='Developers and IT' />,
                to: '/'
            }
        ]
    }
]

export const MainData2 = [
    {
        link:<FormattedMessage id='products' defaultMessage='Products' />,
        cls:'products-link',
        to:'/',
        megamenu:<ProductsMenu />
    },
    {
        link:<FormattedMessage id='solutions' defaultMessage='Solutions' />,
        cls:'solutions-link',
        to:'/',
        megamenu:<SolutionsMenu />
    },
    {
        link:<FormattedMessage id='company' defaultMessage='Company' />,
        cls:'company-link',
        to:'/',
        megamenu:<CompanyMenu />
    },
    {
        link:<FormattedMessage id='resources' defaultMessage='Resources' />,
        cls:'resources-link',
        to:'/',
        megamenu:<ResourcesMenu />
    },
    {
        link:<FormattedMessage id='business' defaultMessage='Business' />,
        cls:'business-link',
        to:'/',
        megamenu:<BusinessMenu />
    },
    {
        link:<FormattedMessage id='pricing' defaultMessage='Pricing' />,
        cls:'pricing-link',
        to:'/'
    }
]