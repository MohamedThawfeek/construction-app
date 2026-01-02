import React from 'react'
import staticText from '../../utils/staticText.json'
import AboutImage from '../../assets/images/img.jpg'

const About = () => {
  const iconMap = {
    certificate: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-award w-6 h-6 text-aboutIconText"><path d="m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"></path><circle cx="12" cy="8" r="6"></circle></svg>,
    people: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>,
    time: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>,
    shield: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path></svg>
  };

  return (
    <div className='w-full min-h-[800px] bg-gray-100 p-4 py-8'>
      <div className='max-w-7xl mx-auto grid 2xl:grid-cols-2 xl:grid-cols-2 lg:grid-cols-2 md:grid-cols-1 sm:grid-cols-1 xs:grid-cols-1 xss:grid-cols-1 mobile:grid-cols-1 gap-14'>
        {/* Left Side - Text Content */}
        <div className='flex flex-col justify-center space-y-6'>
          {/* Title */}
          <h2 className='2xl:text-5xl xl:text-5xl lg:text-5xl md:text-3xl sm:text-3xl xs:text-2xl xss:text-2xl mobile:text-2xl font-bold text-gray-900'>
            {staticText.about.title}
          </h2>
          
          {/* Description Paragraphs */}
          <p className='text-aboutParagraphText text-base lg:text-lg leading-relaxed'>
            {staticText.about.description}
          </p>
          
          <p className='text-aboutParagraphText text-base lg:text-lg leading-relaxed'>
            {staticText.about.description2}
          </p>
          
          {/* Feature Items */}
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6'>
            {staticText.about.items.map((item, index) => {
              const IconComponent = iconMap[item.icon];
              return (
                <div key={index} className='flex items-start space-x-4'>
                  <div className='bg-aboutIconBackground text-aboutIconText p-3 rounded-lg flex-shrink-0'>
                    {IconComponent}
                  </div>
                  <div className='flex-1'>
                    <h3 className='font-bold text-lg text-aboutText mb-1'>
                      {item.title}
                    </h3>
                    <p className='text-aboutParagraphText text-sm leading-relaxed'>
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        
        {/* Right Side - Image */}
        <div className='flex items-center justify-center'>
          <img 
            src={AboutImage} 
            alt="Construction team at work" 
            className='w-full h-[600px] object-cover rounded-lg shadow-lg'
          />
        </div>
      </div>
    </div>
  )
}

export default About