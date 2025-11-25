import BestSelling from '@/app/Components/bestSelling/BestSelling'
import ProductDetails from '@/app/Components/product-details/ProductDetails'
import React from 'react'

function DynamicProduct({params}:{params:{id:number}}) {
  return (
    <div>
<ProductDetails cardId={params.id} />
<BestSelling/>
    </div>
  )
}

export default DynamicProduct