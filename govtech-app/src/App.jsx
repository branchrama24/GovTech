import { useState } from "react";
import "./index.css";

import MainLayout from "./layout/MainLayout";
import Dashboard from "./pages/Dashboard";
import Preparacion from "./pages/Preparacion";
import Revision from "./pages/Revision";

function App() {
  const [view, setView] = useState("dashboard");

  const views = {
    dashboard: <Dashboard />,
    prep: <Preparacion />,
    rev: <Revision />,
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <MainLayout setView={setView}>
        {views[view] || <Dashboard />}
      </MainLayout>
    </div>
  );
}

export default App;