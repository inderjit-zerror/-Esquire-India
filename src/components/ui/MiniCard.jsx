import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const MiniCard = ({url, text}) => {
  return (
    <> 

    <Link href={'/detail'}>
    
      <div className='w-full  h-fit flex gap-[10px] group transition-all duration-300 select-none cursor-pointer'>

        {/* Image-Container */}
        <div className='w-[120px] h-[100px]  overflow-hidden'>
            <Image 
            className='w-full h-full flex object-cover'
            src={url}
            width={1000}
            height={1000}
            />
        </div>

        {/* Text-ontainer */}
        <div className='w-full h-fit m-auto px-[10px]'>
            <p className='text-[1.2rem] leading-[1.2rem]  transition-colors duration-300 group-hover:text-[#a3a3a3]'>{text.length > 40 ? `${text.slice(0, 40)}...` : text}</p>
        </div>

      </div>
      </Link>
    </>
  )
}

export default MiniCard
