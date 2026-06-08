import { useState } from "react";

export default function MainLayout({ children, setView }) {
  const [active, setActive] = useState("dashboard");

  const menu = [
    { name: "Dashboard", key: "dashboard", icon: "📊" },
    { name: "Preparación", key: "prep", icon: "📝" },
    { name: "Revisión", key: "rev", icon: "🔍" },
  ];

  return (
    <div className="flex h-screen bg-slate-100">

      {/* 🔹 Sidebar */}
      <aside className="w-64 bg-slate-900 text-white flex flex-col p-6 shadow-xl">
        
        {/* Logo */}
        <h2 className="text-2xl font-bold mb-10 tracking-wide">
          ⚖️ GovTech
        </h2>

        {/* Menu */}
        <nav className="flex flex-col gap-2">
          {menu.map((item) => (
            <button
              key={item.key}
              onClick={() => {
                setActive(item.key);
                setView(item.key);
              }}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                active === item.key
                  ? "bg-blue-600 shadow-md"
                  : "hover:bg-slate-800 text-slate-300 hover:text-white"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div className="mt-auto text-xs text-slate-400 pt-6 border-t border-slate-700">
          v1.0 MVP
        </div>
      </aside>

      {/* 🔹 Main */}
      <div className="flex-1 flex flex-col">

        {/* 🔹 Header */}
        <header className="bg-white px-6 py-4 flex justify-between items-center border-b border-slate-200">
          <h1 className="text-xl font-semibold text-slate-700 capitalize">
            {active === "dashboard" && "Dashboard"}
            {active === "prep" && "Preparación"}
            {active === "rev" && "Revisión"}
          </h1>

          <div className="flex items-center gap-3">
            <div className="text-sm text-slate-500">
              Bienvenido 👋
            </div>
            <div className="w-9 h-9 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold">
              U
            </div>
          </div>
        </header>

        {/* 🔹 Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>

      </div>
    </div>
  );
}