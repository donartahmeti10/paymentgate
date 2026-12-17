import React from 'react'
import Navbar from '../../components/shared/Navbar/Navbar'
import Banner1 from '../../components/pages/Home/Banner1'
import GlobalMonetization from '../../components/pages/Home/GlobalMonetization'
import PaymentPackage from '../../components/pages/Home/PaymentPackage'
import ControlFinances from '../../components/pages/Home/ControlFinances'
import OurProducts from '../../components/shared/OurProducts/OurProducts'
import PaymentgateBilling from '../../components/pages/Home/PaymentgateBilling'
import PaymentgateRevenue from '../../components/pages/Home/PaymentgateRevenue'
import SimplifyPayments from '../../components/pages/Home/SimplifyPayments'
import OurSolutions from '../../components/shared/OurSolutions/OurSolutions'
import WhyPaymentgate from '../../components/shared/WhyPaymentgate/WhyPaymentgate'
import BusinessExpands from '../../components/pages/Home/BusinessExpands'
import PersonalBusiness from '../../components/pages/Home/PersonalBusiness'
import GrowCustomer from '../../components/pages/Home/GrowCustomer'
import ReachCustomers from '../../components/shared/ReachCustomers/ReachCustomers'
import SellInternationally from '../../components/shared/SellInternationally/SellInternationally'
import OurMission from '../../components/shared/OurMission/OurMission'
import OurNews from '../../components/shared/OurNews/OurNews'
import TrustedByBrands from '../../components/shared/TrustedByBrands/TrustedByBrands'
import Footer from '../../components/shared/Footer/Footer'


const Home = () => {
    return (
        <div className='home-page'>
          <Navbar /> 
          <Banner1 />
          <GlobalMonetization />
          <PaymentPackage />
          <ControlFinances />
          <OurProducts />
          <PaymentgateBilling />
          <PaymentgateRevenue />
          <SimplifyPayments />
          <OurSolutions />
          <WhyPaymentgate />
          <BusinessExpands />
          <PersonalBusiness />
          <GrowCustomer />
          <ReachCustomers />
          <SellInternationally />
          <OurMission />
          <OurNews />
          <TrustedByBrands />
          <Footer />  
        </div>
    )
}

export default Home
