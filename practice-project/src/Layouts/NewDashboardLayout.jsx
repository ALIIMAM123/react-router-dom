// import React from 'react'

// const NewDashboardLayout = () => {
//   return (
//     <div>

//     </div>
//   )
// }

// export default NewDashboardLayout

import React, { useCallback, useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import AddProductModal from "../components/FormModal";

const NewDashboardLayout = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [openForm, setOpenForm] = useState(false);

  const handleToggleCollapsed = useCallback(() => {
    setIsCollapsed((prev) => !prev);
  }, []);

  const handleOpen = useCallback(() => {
    setOpenForm(true);
  }, []);
  const handleClose = useCallback(() => {
    setOpenForm(false);
  }, []);

  return (
    // <>
    // <Header handleToggleCollapsed={handleToggleCollapsed} isCollapsed={isCollapsed} />

    // <div className="flex">
    //     {/* Sidebar */}
    //     <Sidebar isCollapsed={isCollapsed}  handleToggleCollapsed={handleToggleCollapsed}/>

    //     {/* Main Content */}
    //     <div
    //     className={`flex-1 bg-black p-5 px-10 min-h-screen transition-all duration-300
    //     ${isCollapsed ? "ml-[80px]" : "ml-[340px]"} mt-[80px] flex-col flex`}
    //     >
    //         <div className="flex justify-end mb-4">
    //             <button className="bg-white px-4 py-2 text-gray-700 rounded shadow hover:bg-gray-200 transition"
    //              onClick={handleOpen}
    //              setOpenForm={setOpenForm}
    //             >
    //             Add Product
    //             </button>
    //         </div>
    //       <Outlet />
    //     </div>
    // </div>
    // <AddProductModal
    //  openForm={openForm}
    //  handleClose={handleClose}
    // />
    // </>\

    <div className="fixed top-[56px] left-0 right-0 bottom-0 h-[calc(100vh-56px)] flex overflow-hidden bg-black text-white">
      {/* ✅ Sidebar */}
      <div className="w-[340px] bg-gray-900 text-red-400 overflow-y-auto h-full">
        {Array.from({ length: 50 }).map((_, i) => (
          <div key={i} className="p-3 border-b border-gray-800">
            Sidebar Item {i + 1}
          </div>
        ))}
      </div>

      {/* ✅ Content Section */}
      <div className="flex-1 overflow-y-auto h-full bg-gray-800 p-4">
        {Array.from({ length: 100 }).map((_, i) => (
          <div key={i} className="p-3 border-b border-gray-700">
            Content line {i + 1}
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewDashboardLayout;
