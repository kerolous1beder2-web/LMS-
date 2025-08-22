import React from 'react'
  import { Almarai } from 'next/font/google';
    const carioFont = Almarai({
  subsets: ["arabic"],
  weight: ['400','300','700','800']

});
export const Footer = () => {
  return (
    
    <div dir={'rtl'}className={`${carioFont.className} relative dark:bg-primary  text-primary dark:text-secondary text-center p-5`}>
      <p className='peer'> &#9829; شكر و تقدير للاستاذ و الدكتور في مادة الرياضيات: <span className="text-primary-red">ناجي <span className="text-primary-yellow">نصر</span></span>  &#9829;</p>
      <p className='dark:text-secondary peer-hover:-translate-y-5 text-primary scale-0 text-xs peer-hover:scale-100 transition-all  absolute top-0 left-1/2 -translate-x-1/2  z-2 '>الذي احببني في الرياضيات لاصنع هذا</p>
      {/* <p className='mt-5'>all rights for the creative one who's faces alot of problems in his life <span className='text-lg text-primary-yellow'> kerolous <span className="text-primary-red">Alexander</span></span></p> */}
    </div>  
  )
}
