import React from 'react'
import { GiHamburgerMenu } from "react-icons/gi";

/* component depends on the state that is coming from the direct parent in order to open os close the sidebar */
/*   const [isSidebarOpen, setIsSidebarOpen] = useState(false) */
export default function Topmenu({/* isSidebarOpen, */ setIsSidebarOpen}) {
  return (
    <header className='bg-white flex justify-between items-center p-4'>
        <GiHamburgerMenu 
            className='p-2 text-5xl lg:hidden' 
            onClick={() => {setIsSidebarOpen(true)}}
        />
        <h1 className='text-2xl font-bold'>Dashboard</h1>
        <div className='bg-gray-300 w-10 h-10 rounded-full'></div>
    </header>
  )
}
