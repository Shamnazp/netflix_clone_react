import React from 'react'

const Subscription = () => {
  return (
    <div className='pt-10 ml-40 flex flex-col items-center gap-5 py-10'>
      <div className='text-center'>
        Ready to watch? Enter you email to create or restart your membership.
      </div>
      <div>
        <input className='bg- border-gray-500 p-3 pr-64 mr-5 rounded text-black' type="text" placeholder='Email Address'/>
        <button className='bg-red-600 text-white text-2 font-bold py-3 px-5 rounded'>Get Started</button>
      </div>
    </div>
  )
}

export default Subscription

