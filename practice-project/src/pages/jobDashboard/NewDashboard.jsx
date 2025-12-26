import React from 'react'
import Sidebar from '../../components/Sidebar'
import SidebarDashboard from '../../components/SidebarDashboard'

const NewDashboard = () => {
  return (
    // <div className='bg-black min-h-screen flex'>
    //   <div className='sidebar-section text-teal-50'>
    //     <SidebarDashboard />
    //   </div>
    //   <div className='content-section text-teal-50 flex-1'>
    //     content section
    //   </div>

    // </div>


<div class="fixed top-[56px] bottom-0 flex overflow-hidden">
  <aside class="w-[340px] overflow-y-auto">Sidebar</aside>
  <main class="flex-1 overflow-y-auto">Content</main>
</div>


  )
}

export default NewDashboard
