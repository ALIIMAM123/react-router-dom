import React, { useState, useCallback, useMemo } from "react";
import { Link } from "react-router-dom";
import { IoIosArrowForward, IoIosArrowDown } from "react-icons/io";
import { RiDashboardFill } from "react-icons/ri";
import { TbBrandBooking, TbReportAnalytics } from "react-icons/tb";
import {
  MdOutlineMiscellaneousServices,
  MdAddBusiness,
  MdManageAccounts,
  MdCategory,
  MdReceiptLong,
  MdOutlinePayment,
  MdSupportAgent,
} from "react-icons/md";
import { FaListAlt } from "react-icons/fa";

const sidebarDummyData = [
  { id: 1, fieldName: "Dashboard", icon: <RiDashboardFill /> },
  { id: 2, fieldName: "Booking", icon: <TbBrandBooking /> },
  {
    id: 3,
    fieldName: "Reports",
    icon: <TbReportAnalytics />,
    subMenu: [
      { id: "31", fieldName: "Overview", icon: <RiDashboardFill /> },
      { id: "32", fieldName: "Booking Calendar", icon: <RiDashboardFill /> },
    ],
  },
  {
    id: 4,
    fieldName: "Services",
    icon: <MdOutlineMiscellaneousServices />,
    subMenu: [
      { id: "41", fieldName: "All Services", icon: <FaListAlt /> },
      { id: "42", fieldName: "Add New Service", icon: <MdAddBusiness /> },
      { id: "43", fieldName: "Manage Services", icon: <MdManageAccounts /> },
      { id: "44", fieldName: "Service Categories", icon: <MdCategory /> },
      { id: "45", fieldName: "Service Logs", icon: <MdReceiptLong /> },
      { id: "46", fieldName: "Billing & Plans", icon: <MdOutlinePayment /> },
      { id: "47", fieldName: "Support Requests", icon: <MdSupportAgent /> },
    ],
  },
];

const Sidebar = ({ isCollapsed }) => {
  const [openMenu, setOpenMenu] = useState(null);
  const handleToggle = useCallback((id) => {
    setOpenMenu((prev) => (prev === id ? null : id));
  }, []);

  const sidebarList = useMemo(() => sidebarDummyData, []);
  

  return (
    <div
      className={`h-[calc(100vh-80px)] bg-black text-white border-r border-gray-800 
      transition-all duration-300 overflow-y-auto fixed top-20 left-0 z-40
      ${isCollapsed ? "w-[80px]" : "w-[340px]"}`}
    >
      <ul className="py-6 px-4">
        {sidebarList.map((item) => (
          <li key={item.id} className="mb-2">
            <div
              onClick={() => handleToggle(item.id)}
              onMouseEnter={()=>handleToggleCollapsed(true)}
              className="flex justify-between items-center p-3 bg-gray-800 rounded-md cursor-pointer hover:bg-gray-700 transition-all"
            >
              <div className="flex items-center gap-3">
                {/* ✅ Always show icon */}
                <span className="text-xl">{item.icon}</span>
                {/* ✅ Hide label when collapsed */}
                {!isCollapsed && <span className="text-lg">{item.fieldName}</span>}
              </div>

              {/* ✅ Show arrows only when expanded */}
              {!isCollapsed &&
                item.subMenu &&
                (openMenu === item.id ? (
                  <IoIosArrowDown />
                ) : (
                  <IoIosArrowForward />
                ))}
            </div>

            {/* ✅ Submenu visible only when expanded */}
            {!isCollapsed && item.subMenu && openMenu === item.id && (
              <ul className="ml-6 mt-2">
                {item.subMenu.map((sub) => (
                  <li
                    key={sub.id}
                    className="p-2 text-sm bg-gray-900 hover:bg-gray-700 rounded-md mb-1 flex items-center gap-2"
                  >
                    {sub.icon}
                    <Link
                      to={`/rc/role-clarity/${sub.fieldName
                        .toLowerCase()
                        .replace(/\s+/g, "-")}`}
                    >
                      {sub.fieldName}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Sidebar;
