import React from 'react'
import { 
  LuBuilding2, 
  LuMapPin, 
  LuPhone, 
  LuMail 
} from 'react-icons/lu'
import { 
  FaFacebookF, 
  FaTwitter, 
  FaInstagram, 
  FaLinkedinIn 
} from 'react-icons/fa'
import staticText from '../../utils/staticText.json'

const Footer = () => {
  return (
    <div className='w-full bg-footerBackground'>
      <div className='w-full max-w-7xl mx-auto min-h-[500px] grid 2xl:grid-cols-4 xl:grid-cols-4 lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-2 xs:grid-cols-2 xss:grid-cols-1 mobile:grid-cols-1 gap-10 p-4 py-12'>
        
        {/* Column 1: Company Information */}
        <div className='flex flex-col space-y-4 2xl:col-span-1 xl:col-span-1 lg:col-span-1 md:col-span-2 sm:col-span-2 xs:col-span-2 xss:col-span-2 mobile:col-span-2'>
          <div className='flex items-center space-x-3 mb-2'>
          <div className="w-10 h-10 md:w-12 md:h-12 bg-footerIconBackground rounded-lg flex items-center justify-center">
              <svg
                className="w-6 h-6 md:w-7 md:h-7 text-footerIconText"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
              >
                {/* Construction barrier icon - horizontal bar with diagonal stripes */}
                <line x1="4" y1="8" x2="20" y2="8" strokeLinecap="round" />
                <line x1="4" y1="12" x2="20" y2="12" strokeLinecap="round" />
                <line x1="4" y1="16" x2="20" y2="16" strokeLinecap="round" />
                <line x1="6" y1="6" x2="6" y2="18" strokeLinecap="round" />
                <line x1="18" y1="6" x2="18" y2="18" strokeLinecap="round" />
                <line x1="7" y1="7" x2="17" y2="17" />
                <line x1="7" y1="17" x2="17" y2="7" />
              </svg>
            </div>
            <div className='flex flex-col'>
            <h3 className='text-2xl font-bold text-footerText'>{staticText.footer.title}</h3>
          <p className='text-sm text-footerText opacity-80'>{staticText.footer.subtitle}</p> 

            </div>
          </div>
          <p className='text-sm text-footerDescription leading-relaxed'>
            {staticText.footer.description}
          </p>
          <div className='flex items-center space-x-3 pt-2'>
            <a href='#' className='w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center text-footerText hover:bg-orange-500 hover:border-orange-500 transition-colors'>
              <FaFacebookF className='w-4 h-4' />
            </a>
            <a href='#' className='w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center text-footerText hover:bg-orange-500 hover:border-orange-500 transition-colors'>
              <FaTwitter className='w-4 h-4' />
            </a>
            <a href='#' className='w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center text-footerText hover:bg-orange-500 hover:border-orange-500 transition-colors'>
              <FaInstagram className='w-4 h-4' />
            </a>
            <a href='#' className='w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center text-footerText hover:bg-orange-500 hover:border-orange-500 transition-colors'>
              <FaLinkedinIn className='w-4 h-4' />
            </a>
          </div>
        </div>

        {/* Column 2: Services */}
        <div className='flex flex-col space-y-4'>
          <h3 className='text-lg font-bold text-footerText mb-2'>Services</h3>
          <ul className='flex flex-col space-y-3'>
            <li>
              <a href='#' className='text-sm text-footerText hover:text-orange-500 transition-colors'>
                Commercial Construction
              </a>
            </li>
            <li>
              <a href='#' className='text-sm text-footerText hover:text-orange-500 transition-colors'>
                Residential Building
              </a>
            </li>
            <li>
              <a href='#' className='text-sm text-footerText hover:text-orange-500 transition-colors'>
                Renovation & Remodeling
              </a>
            </li>
            <li>
              <a href='#' className='text-sm text-footerText hover:text-orange-500 transition-colors'>
                Project Management
              </a>
            </li>
            <li>
              <a href='#' className='text-sm text-footerText hover:text-orange-500 transition-colors'>
                Interior Design
              </a>
            </li>
            <li>
              <a href='#' className='text-sm text-footerText hover:text-orange-500 transition-colors'>
                Repair & Maintenance
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3: Quick Links */}
        <div className='flex flex-col space-y-4'>
          <h3 className='text-lg font-bold text-footerText mb-2'>Quick Links</h3>
          <ul className='flex flex-col space-y-3'>
            <li>
              <a href='#' className='text-sm text-footerText hover:text-orange-500 transition-colors'>
                About Us
              </a>
            </li>
            <li>
              <a href='#' className='text-sm text-footerText hover:text-orange-500 transition-colors'>
                Our Projects
              </a>
            </li>
            <li>
              <a href='#' className='text-sm text-footerText hover:text-orange-500 transition-colors'>
                Careers
              </a>
            </li>
            <li>
              <a href='#' className='text-sm text-footerText hover:text-orange-500 transition-colors'>
                Blog
              </a>
            </li>
            <li>
              <a href='#' className='text-sm text-footerText hover:text-orange-500 transition-colors'>
                Safety
              </a>
            </li>
            <li>
              <a href='#' className='text-sm text-footerText hover:text-orange-500 transition-colors'>
                Privacy Policy
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4: Contact Us */}
        <div className='flex flex-col space-y-4 2xl:col-span-1 xl:col-span-1 lg:col-span-1 md:col-span-2 sm:col-span-2 xs:col-span-2 xss:col-span-2 mobile:col-span-2'>
          <h3 className='text-lg font-bold text-footerText mb-2'>Contact Us</h3>
          <div className='flex flex-col space-y-4'>
            <div className='flex items-start space-x-3'>
              <LuMapPin className='w-5 h-5 text-footerText mt-0.5 flex-shrink-0' />
              <p className='text-sm text-footerText leading-relaxed'>
                {staticText.contact.office.address.join(' ')}
              </p>
            </div>
            <div className='flex items-center space-x-3'>
              <LuPhone className='w-5 h-5 text-footerText flex-shrink-0' />
              <p className='text-sm text-footerText'>
                {staticText.contact.phone.numbers[0]}
              </p>
            </div>
            <div className='flex items-center space-x-3'>
              <LuMail className='w-5 h-5 text-footerText flex-shrink-0' />
              <p className='text-sm text-footerText'>
                {staticText.contact.email.addresses[0]}
              </p>
            </div>
          </div>
          <div className='pt-4'>
            <p className='text-sm font-semibold text-footerText mb-2'>Business Hours:</p>
            <div className='flex flex-col space-y-1 text-sm text-footerDescription'>
              <p>Mon - Fri: 8:00 AM - 6:00 PM</p>
              <p>Sat: 9:00 AM - 4:00 PM</p>
              <p>Sun: Closed</p>
            </div>
          </div>
        </div>

      </div>
      
      {/* Copyright Section */}
      <div className='w-full border-t border-gray-700 py-6'>
        <div className='w-full max-w-7xl mx-auto px-4'>
          <p className='text-center text-sm text-footerDescription'>
            {staticText.footer.copyright}
          </p>
        </div>
      </div>
    </div>
  )
}

export default Footer