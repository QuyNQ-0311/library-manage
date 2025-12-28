import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { BookOpen, User, LogOut } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import viteLogo from "/vite.svg";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const { logout } = useAuth();
  const nav = useNavigate();

  const onLogout = () => {
    logout();
    nav("/login");
  };

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  return (
    <aside
      className={`min-h-screen bg-white border-r border-gray-200 flex flex-col transition-all duration-300 ease-in-out ${
        isOpen ? "w-64" : "w-20"
      }`}
    >
      <div className="flex items-center justify-between gap-2 p-3">
        <div className="flex items-center gap-2" onClick={toggleSidebar}>
          <img
            src={viteLogo}
            alt="Vite logo"
            className="w-12 h-12 flex-shrink-0"
          />
          {isOpen && (
            <div>
              <h1 className="text-2xl font-bold text-gray-900 whitespace-nowrap">Library</h1>
              <p className="text-md font-bold text-gray-900 whitespace-nowrap">Manager</p>
            </div>
          )}
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `flex items-center ${isOpen ? "gap-3" : "justify-center"} px-4 py-3 rounded-xl transition-all ${
              isActive
                ? "bg-indigo-50 text-indigo-700 font-semibold"
                : "text-gray-700 hover:bg-gray-50"
            }`
          }
          title="Quản lý sách"
        >
          <BookOpen className="w-5 h-5 flex-shrink-0" />
          {isOpen && <span>Quản lý sách</span>}
        </NavLink>

        <NavLink
          to="/profile"
          className={({ isActive }) =>
            `flex items-center ${isOpen ? "gap-3" : "justify-center"} px-4 py-3 rounded-xl transition-all ${
              isActive
                ? "bg-indigo-50 text-indigo-700 font-semibold"
                : "text-gray-700 hover:bg-gray-50"
            }`
          }
          title="Profile"
        >
          <User className="w-5 h-5 flex-shrink-0" />
          {isOpen && <span>Profile</span>}
        </NavLink>
      </nav>

      <div className="p-4 border-t border-gray-200">
        <button
          onClick={onLogout}
          className={`w-full flex items-center ${isOpen ? "gap-3" : "justify-center"} px-4 py-3 rounded-xl bg-red-50 text-red-700 hover:bg-red-100 transition-all font-medium`}
          title="Đăng xuất"
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {isOpen && <span>Đăng xuất</span>}
        </button>
      </div>
    </aside>
  );
}

