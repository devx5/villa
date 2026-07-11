import React from 'react'
import AllCompo from '../components/AllCompo'
import Footer from '../components/Footer'
import { CartProvider } from 'react-use-cart'
import { AllData } from '../Data/AllData'
function Page() {
    return(
    <div>
      
<AllCompo/>

    </div>
    )
}

function AllProducts() {
  return (
    <div>
    <CartProvider>
      
      <Page/>
        </CartProvider>
    </div>
  )
}

export default AllProducts
