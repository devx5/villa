import React from 'react'
import AllCompo from '../componenets/AllCompo'
import HeaderText from './HeaderText'
import SinglePropertySection from './SinglePropertySection'
import BestDeal from '../Home/BestDeal'
import Footer from '../componenets/Footer'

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
