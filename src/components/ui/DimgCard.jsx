import Image from 'next/image'
import React from 'react'

const DimgCard = ({src}) => {
  return (
    <div className='w-full h-fit'>
     <Image 
     className='w-full h-fit object-fill'
     src={src}
     width={1000}
     height={1000}
     alt='img2-D'
     />
    </div>
  )
}

export default DimgCard
