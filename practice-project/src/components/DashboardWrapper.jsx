// import React from 'react';
// import { Outlet } from 'react-router-dom';
// import Sidebar from './Sidebar';

// const DashboardWrapper = () => {
//     return (
//         <div className='dasboard-wrapper'>
//             <Sidebar /> 
//             <div className='flex-1 bg-black text-white'>
//                 <Outlet />
//             </div>
//         </div>
      
//     )
// }

// export default DashboardWrapper

import React from 'react';
import { Outlet } from 'react-router-dom';

const DashboardWrapper = () => {
  return (
    <div className="dashboard-wrapper bg-black text-white flex-1">
      <h2 className="p-4">Dashboard Content Area</h2>
      ✅ This outlet will render nested dashboard pages if you add them later
      <Outlet />
    </div>
  );
};

export default DashboardWrapper;
