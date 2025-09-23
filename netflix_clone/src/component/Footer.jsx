import React from 'react'

const Footer = () => {
  const footerLinks = [
    ["FAQ", "Investor Relations", "Privacy", "Speed Test"],
    ["Help Centre", "Jobs", "Cookie Preferences", "Legal Notices"],
    ["Account", "Ways to Watch", "Corporate Information", "Only on Netflix"],
    ["Media Centre", "Terms of Use", "Contact Us"]
  ]

  return (

    <div className="bg-black text-[14px] text-gray-400 px-40 py-10 ">
      <div className="mb-5">
        Questions? Call 000-800-919-1743
      </div>
      <div className='flex justify-between underline'>
        <div className='w-[200px] list-none'>
          <li>FAQ</li>
          <li>Investor Relations</li>
          <li>Privacy</li>
          <li>Speed Test</li>
        </div>
        <div className='w-[200px] list-none'>
          <li>Help Centre</li>
          <li>Jobs</li>
          <li>Cookie Preferences</li>
          <li>Legal Notices</li>
        </div>
        <div className='w-[200px] list-none'>
          <li>Account</li>
          <li>Ways to Watch</li>
          <li>Corporate Information</li>
          <li>Only on Netflix</li>
        </div>
        <div className='w-[200px] list-none'>
          <li>Media Centre</li>
          <li>Terms of Use</li>
          <li>Contact Us</li>
        </div>

      </div>


      <div className='pt-10 '>
        <select className="pr-20 border p-1 mr-2 border-gray-500 bg-gray-700 text-white font-bold rounded">
          <option value="English">English</option>
          <option value="Arabic">Arabic</option>
        </select>
      </div>

      <div className="mt-10 font-bold ">
        <p>Netflix India</p>
      </div>
      <div className='mt-3'>
        This page is protected by Google reCAPTCHA to ensure you're not a bot.   
        <span className='text-blue-950 font-bold'>  Learn more.</span>
      </div>
    </div>
  )
}

export default Footer
