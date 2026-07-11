import React from 'react'
import AllCompo from '../components/AllCompo'
import Footer from '../components/Footer'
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
