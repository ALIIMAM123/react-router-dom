import React,{useState,useEffect} from "react";
import { Home, BarChart2, User, Menu } from "lucide-react";

const SidebarDashboard = () => {

    const [isCollapsed, setIsCollapsed] = useState(window.innerWidth < 768);

useEffect(() => {
  const handleResize = () => setIsCollapsed(window.innerWidth < 768);
  window.addEventListener("resize", handleResize);
  return () => window.removeEventListener("resize", handleResize);
}, []);


  return (
    <div className="h-full flex flex-col">
      {/* 🔹 Header / Logo Section */}
      <div className="flex items-center justify-between p-4 border-b border-gray-700">
        <div className="flex items-center gap-2">
          <div className="bg-teal-500 rounded-full w-8 h-8"></div>
          {!isCollapsed && <span className="font-bold text-lg">MyDashboard</span>}
        </div>

        {/* Hamburger toggle (only visible on mobile) */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="md:hidden text-white"
        >
          <Menu size={22} />
        </button>
      </div>

      {/* 🔹 Navigation Items */}
      <div className="flex-1 p-4 space-y-3">
        <SidebarItem icon={<Home size={22} />} label="Home" collapsed={isCollapsed} />
        <SidebarItem icon={<BarChart2 size={22} />} label="Analytics" collapsed={isCollapsed} />
        <SidebarItem icon={<User size={22} />} label="Profile" collapsed={isCollapsed} />
      </div>

      {/* 🔹 Footer */}
      <div className="p-4 border-t border-gray-700 text-sm text-gray-400">
        {!isCollapsed && <p>© 2025 MyApp</p>}
      </div>
    </div>
  );
};

const SidebarItem = ({ icon, label, collapsed }) => (
  <div
    className={`flex items-center gap-3 hover:bg-gray-800 p-2 rounded-md cursor-pointer transition-colors duration-200 ${
      collapsed ? "justify-center" : ""
    }`}
  >
    {icon}
    {!collapsed && <span>{label}</span>}
  </div>
);

export default SidebarDashboard;
