import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'

const TopDoctors = () => {
  const navigate = useNavigate()
  const { doctors } = useContext(AppContext)
 
  return (
    <section className='py-20 px-4 md:px-8 bg-white'>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-600 rounded-full text-sm font-medium mb-6">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
            </svg>
            Top Rated Professionals
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            Meet Our
            <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent"> Expert Doctors</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Book appointments with our highly qualified and experienced healthcare professionals, trusted by thousands of patients
          </p>
        </div>

        {/* Doctors Grid */}
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-16'>
          {doctors.slice(0,8).map((item,index) => (
            <div 
              onClick={() => {navigate(`/appointment/${item._id}`); scrollTo(0,0)}} 
              className='group bg-white rounded-3xl overflow-hidden cursor-pointer shadow-sm hover:shadow-2xl border border-gray-100 hover:border-blue-200 transition-all duration-500 hover:-translate-y-3' 
              key={index}
            >
              {/* Image Container */}
              <div className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-emerald-50">
                <img 
                  className='w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500' 
                  src={item.image} 
                  alt={item.name} 
                />
                
                {/* Availability Badge */}
                <div className={`absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-sm ${
                  item.available 
                    ? 'bg-green-500/90 text-white' 
                    : 'bg-gray-500/90 text-white'
                }`}>
                  <div className={`w-2 h-2 rounded-full ${item.available ? 'bg-white' : 'bg-gray-300'} animate-pulse`}></div>
                  {item.available ? 'Available Now' : 'Not Available'}
                </div>

                {/* Rating Badge */}
                <div className="absolute top-4 right-4 flex items-center gap-1 px-2 py-1 bg-white/90 backdrop-blur-sm rounded-full">
                  <svg className="w-3 h-3 text-yellow-400 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                  <span className="text-xs font-semibold text-gray-700">4.9</span>
                </div>
              </div>

              {/* Content */}
              <div className='p-6'>
                <h3 className='text-gray-900 text-xl font-bold mb-2 group-hover:text-blue-600 transition-colors duration-300'>
                  Dr. {item.name}
                </h3>
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-1 h-4 bg-gradient-to-b from-blue-500 to-emerald-500 rounded-full"></div>
                  <p className='text-gray-600 font-medium'>{item.speciality}</p>
                </div>
                
                {/* Experience & Fees */}
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <span>{item.experience} exp.</span>
                  <span className="font-semibold text-gray-900">${item.fees}</span>
                </div>

                {/* Book Button */}
                <button className="w-full bg-gradient-to-r from-blue-600 to-emerald-600 text-white py-3 rounded-2xl font-semibold opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:from-blue-700 hover:to-emerald-700">
                  Book Appointment
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <button 
            onClick={() => { navigate('/doctors'); scrollTo(0,0) }} 
            className='group inline-flex items-center gap-3 bg-gradient-to-r from-gray-900 to-gray-800 text-white px-12 py-4 rounded-2xl font-semibold hover:from-gray-800 hover:to-gray-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1'
          >
            View All Doctors
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}

export default TopDoctors
