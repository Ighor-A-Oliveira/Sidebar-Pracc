import React from 'react'
import { IoMdClose, IoIosDocument } from "react-icons/io";
import { MdSpaceDashboard } from "react-icons/md";
import { FaFolder, FaCalendarAlt, FaSun, FaMoon  } from "react-icons/fa";
import { BsGraphUp } from "react-icons/bs";





/* component depends on the state that is coming from the direct parent in order to open os close the sidebar */
/*   const [isSidebarOpen, setIsSidebarOpen] = useState(false) */
/*   const [darkMode, setDarkMode] = useState(false) */
export default function Sidebar( {isSidebarOpen, setIsSidebarOpen, darkMode, setDarkMode} ) {
    const navItens = [
        {name:"Dashboard", icon:<MdSpaceDashboard />},
        {name:"Projects", icon:<FaFolder />},
        {name:"Calendar", icon:<FaCalendarAlt />},
        {name:"Documents", icon:<IoIosDocument />},
        {name:"Reports", icon:<BsGraphUp />},
    ]
  return (
    <div className={`bg-white w-64 h-screen shadow fixed ${isSidebarOpen ? "translate-x-0": "-translate-x-64"} lg:translate-x-0 lg:static transform transition-transform`}>
        <div className='p-4 flex justify-between border-b'>
            <div className='text-3xl font-bold'>Logo</div>
            <IoMdClose className='text-3xl lg:hidden' onClick={() => {setIsSidebarOpen(false)}}/>
        </div>

        {/* navigation bar */}
        <div className='p-4 space-y-2'>
            {navItens.map((item, idx) => {
                return(
                    <div className='flex items-center p-2 hover:bg-gray-100 rounded-md' key={idx}>
                        <div className='text-2xl pr-2'>{item.icon}</div>
                        <div className='text-xl'>{item.name}</div>
                    </div>
                )
            })}

            {/* dark mode button */}
            <div className='flex justify-left p-1'>
                {   
                darkMode ? 
                    (
                        <FaSun className='p-2 bg-black text-white text-4xl rounded-full' onClick={() => {setDarkMode(false)}} />
                    )
                    :
                    (
                        <FaMoon className='p-2 bg-black text-white text-4xl rounded-full' onClick={() => {setDarkMode(true)}} />
                    )
                }
            </div>

            
        </div>
    </div>
  )
}
