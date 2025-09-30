import React from 'react'

const Navbar = () => {
    return (
        <div className=' bg-white py-3 flex flex-row justify-between items-center'>
            <div className='flex gap-1 px-10'>
                <p className='text-gray-400 font-semibold cursor-pointer'>Home</p>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="20" fill="none" stroke="gray" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 6 15 12 9 18"></polyline>
                    </svg>
                <p className='font-bold cursor-pointer'>Dashboard V2</p>
            </div>
            <div className='flex flex-row gap-15 px-10'>
                <div className='flex flex-row gap-1'>
                    <div className='relative top-1 left-8'>
                        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                            <path d="M10 4a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM21 21l-4.35-4.35" fill="none" stroke="gray" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                    <input className='bg-gray-100 w-100 py-1 border-1 border-gray-300 rounded-md placeholder: px-8' placeholder='Search anything...' />
                </div>
                <div className='flex gap-5 items-center'>
                    <div className='w-12 mx-[-23px] cursor-pointer'>
                        <img src="./public/user.png" alt="user img" />
                    </div>
                    <p className='text-gray-500 font-bold text-[14px] text-center'>Client</p>
                    <button className='py-1 cursor-pointer hover:bg-green-700 bg-green-400 px-4 rounded-md text-white'>Logout</button>
                </div>
            </div>
        </div>
    )
}

export default Navbar
