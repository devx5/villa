import React from 'react'
import AllCompo from '../components/AllCompo'
import HeaderText from './HeaderText'
import SinglePropertySection from './SinglePropertySection'
import BestDeal from '../Home/BestDeal'
import Footer from '../components/Footer'

function AllDetails() {
  return (
    <div>
      <AllCompo />
      <HeaderText />
      <SinglePropertySection />
      <BestDeal />
      <Footer />
    </div>
  )
}

export default AllDetails
