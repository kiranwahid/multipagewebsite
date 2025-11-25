import React from 'react'
import Heading from '../Components/heading/Heading'
import ProductSection from '../Components/productsection/ProductSection'

function ShopSection() {
  return (
    <>
    <section>
      {/* Add your heading component here */}
        <Heading/>
        {/* Add your productSection component here */}
        <ProductSection/>
    </section>
    </>
  )
}

export default ShopSection