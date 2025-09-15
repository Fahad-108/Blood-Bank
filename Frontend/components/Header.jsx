import React from 'react'
import { Droplet } from 'lucide-react'
import icon from '../assets/icon.svg'

const Header = () => {
  return (
    <header className="bg-gradient-to-r from-red-700 to-red-600 text-white py-5 px-8 shadow-md flex items-center justify-between">
      <div className="flex items-center gap-4">
        <img
          src={icon}
          alt="App Logo"
          className="w-12 h-12 rounded-full  shadow-lg"
        />
        <div>
          <h1 className="text-2xl font-bold tracking-wide">
            Blood Bank
          </h1>
          <p className="text-sm text-red-100 italic">
            Donate blood, save lives. Every drop counts.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 animate-fade-in">
        <Droplet size={30} className="text-white drop-shadow animate-pulse" />
        <span className="hidden sm:inline text-sm font-medium tracking-wide">
          Be a hero. Give the gift of life.
        </span>
      </div>
    </header>
  )
}

export default Header
