import { useState } from 'react';
import './App.css'
import Topmenu from './components/Topmenu';
import Sidebar from './components/Sidebar';



function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(false)

  return (
    <div className={`${darkMode ? 'dark' : 'light'} bg-gray-100 dark:bg-black h-screen w-screen flex`}>
      {/* sidebar */}
      <Sidebar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} darkMode={darkMode} setDarkMode={setDarkMode}/>
      {/* main content */}
      <main className='flex-1'>
        {/* main menu in the top middle of the screen */}
        <Topmenu setIsSidebarOpen={setIsSidebarOpen}/>
      </main>
    </div>
  )
}

export default App
