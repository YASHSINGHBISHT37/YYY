import React from 'react'

export default function PageNotFound() {
  return (
    <div className='w-full min-h-screen flex items-end md:p-10 p-6 pb-26 bg-bg fixed z-99999'>

      {/* <h1 className='md:text-[140vh] md:rotate-0 rotate-90 text-[70vh] -tracking-[6vh] md:-tracking-[6vh] z-9999 absolute text-accent font-bold top-1/2 left-1/2 md:pr-10 -translate-x-1/2 -translate-y-1/2'>404</h1> */}
      <h1 className='text-[24vh] -tracking-[2.5vh] pr-6 z-9999 absolute text-accent font-bold top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>404</h1>

      <h1 className='md:text-4xl text-2xl tracking-tighter relative z-999999 hidden md:block'>404 Error, Page Not Found. The required URL <br /> doesn't exist. Go to back to
        <a href='/' className='tracking-normal cursor-pointer underline'> myResult®</a>
      </h1>

      <div className='w-full h-full backdrop-blur-md z-99999 absolute top-0 left-0'></div>
      <h1 className='md:text-4xl text-xl tracking-tighter leading-6 mb-10 relative z-9999999 md:hidden'>404 Error, Page Not Found. <br /> The required URL doesn't exist. Go to back to
        <a href='/' className='tracking-normal cursor-pointer underline'> myResult®</a>
      </h1>
    </div>
  )
}