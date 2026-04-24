import React from 'react'
import AllCompo from '../componenets/AllCompo'
import Footer from '../componenets/Footer'
import HeaderContat from './HeaderContat'
import ContactPage from './ContactPage'

function AllContact() {
  return (
    <div>
      <AllCompo />
      <HeaderContat />
      <ContactPage />
      <Footer />
    </div>
  )
}

export default AllContact
