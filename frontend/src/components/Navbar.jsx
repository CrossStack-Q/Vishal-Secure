import React from 'react'

const Navbar = () => {
  return (
    <div className='flex justify-between p-2 bg-red-400'>
        <div>
            Logo
        </div>
        <div className='gap-4 flex'>
            <span>
                Home
            </span>
            <span>
                Public Tools
            </span>
            <span>
                FAQ
            </span>
            <span>
                Options
            </span>
            <button>
                Login
            </button>
        </div>
    </div>
  )
}

export default Navbar