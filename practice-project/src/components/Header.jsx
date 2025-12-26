// // import React from 'react'
// // import { a } from 'react-router-dom'

// // const Header = () => {
// //   return (
// //     <div className='header-container max-h-6 bg-red-900 text-white'>
// //        <nav className='flex justify-between items-center'>
// //         <section className='text-2xl'>Logo</section>
// //         <section>
// //             <ul className='flex justify-between items-center gap-x-4 list-type-none ' >
// //                 <li className='list-disc-none'>Home</li>
// //                 <li className='list-disc-none'>About Us</li>
// //                 <a className='list-disc-none'>Logout</a>
// //             </ul>
// //         </section>
// //        </nav>
// //     </div>
// //   )
// // }

// // export default Header


// import React from 'react';
// // import { a } from 'react-router-dom';
// import { GiHamburgerMenu } from "react-icons/gi";
// const Header = () => {
//   return (
//     <header className="text-white bg-black h-20 max-h-20 px-12 py-7 w-full">
//      <nav className="container mx-auto flex justify-between items-center h-full px-14 ">
//     <section className="text-2xl font-bold">Logo</section>
//       <div className='block md:hidden'>
//           <GiHamburgerMenu  className="text-white" />  
//       </div>

//     <ul className=" items-center gap-x-8 hidden md:flex">
//       <li><a to="/" className="hover:underline">Home</a></li>
//       <li><a to="/about" className="hover:underline">About Us</a></li>
//       <li><a to="/logout" className="hover:underline">Logout</a></li>
//     </ul>
//   </nav>
// </header>

//   );
// };

// export default Header;


import React from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoLogoPinterest } from "react-icons/io";

const Header = ({ handleToggleCollapsed,isCollapsed }) => {
  return (
    <header className="text-white bg-black h-20 flex items-center justify-between px-6 shadow-md w-full fixed z-10">
      
      {/* ✅ Left Section (Logo + Hamburger) */}
      <div className="flex items-center  gap-x-6 w-[330px]" >
        {/* Hamburger icon on left side */}
        <GiHamburgerMenu
          className={`text-white text-2xl cursor-pointer order-1 ${isCollapsed ? ' justify-start' : ''}`}
          onClick={handleToggleCollapsed}
        />
        {
            isCollapsed ? 
             <span className="text-2xl font-bold">
            <IoLogoPinterest />
        </span>
        :
        <span className="text-2xl font-bold">Logo</span>

        }
      </div>

      {/* ✅ Right Menu */}
      <ul className="items-center gap-x-8 hidden md:flex">
        <li><a href="/" className="hover:underline">Home</a></li>
        <li><a href="/about" className="hover:underline">About Us</a></li>
        <li><a href="/logout" className="hover:underline">Logout</a></li>
      </ul>
    </header>
  );
};

export default Header;

