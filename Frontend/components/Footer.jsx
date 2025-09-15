import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-red-700 to-red-600 text-white py-6 mt-10 shadow-inner">
      <div className="text-center space-y-1">
        <p className="text-sm sm:text-base font-semibold">
          &copy; {new Date().getFullYear()} Blood Bank. All rights reserved.
        </p>
        <p className="text-xs sm:text-sm text-red-100">
          Together we save lives — one drop at a time.
        </p>
        <p className="text-xs sm:text-sm mt-2 text-red-200 italic">
          Developed with ❤️ by Fahad Raza
        </p>
      </div>
    </footer>
  )
}

export default Footer
