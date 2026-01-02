import React from 'react'
import staticText from '../../utils/staticText.json'

const Experience = () => {
  return (
    <div className='min-h-[150px] bg-experienceBackground text-experienceText'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12'>
        <div className='grid 2xl:grid-cols-4 xl:grid-cols-4 lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-2 xs:grid-cols-2 xss:grid-cols-2 mobile:grid-cols-2 gap-8'>
          {staticText.experience.map((item, index) => (
            <div key={index} className='text-center flex-1 '>
              <p className='text-4xl md:text-5xl font-bold mb-2'>{item.value}</p>
              <h2 className='text-lg'>{item.label}</h2>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Experience 