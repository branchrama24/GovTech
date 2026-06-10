import { useState } from "react"
import "./index.css"

function App() {
  const [user, setUser] = useState(null)
  const [view, setView] = useState("dashboard")

  // 🔹 Mock DB (ahora con requisitos)
  const [tenders, setTenders] = useState([
    {
      id: 1,
      title: "Construcción de puente",
      status: "PUBLISHED",
      budget: 500000,
      requirements: ["Experiencia", "Certificado ISO", "Balance"]
    }
  ])

  const [applications, setApplications] = useState([
    {
      id: 1,
      company: "Tech SA",
      tender: "Construcción de puente",
      status: "UNDER_REVIEW",
      score: 85
    }
  ])

  // 🔹 LOGIN SIMULADO
  const login = (role) => {
    setUser({ name: "Demo User", role })
  }

  if (!user) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-100">
        <div className="card w-80 text-center">
          <h1 className="text-xl font-bold mb-4">Login Demo</h1>
          <button onClick={() => login("buyer")} className="btn-primary w-full mb-2">
            Soy Comprador
          </button>
          <button onClick={() => login("supplier")} className="btn-success w-full">
            Soy Proveedor
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 font-sans">

      {/* NAV */}
      <div className="flex justify-between mb-6">
        <div className="flex gap-4">
          <button onClick={() => setView("dashboard")} className="btn-primary">Dashboard</button>

          {user.role === "buyer" && (
            <button onClick={() => setView("create")} className="btn-success">
              Crear Licitación
            </button>
          )}

          {user.role === "supplier" && (
            <button onClick={() => setView("apply")} className="btn-success">
              Postularme
            </button>
          )}

          {user.role === "buyer" && (
            <button onClick={() => setView("review")} className="btn-primary">
              Evaluar
            </button>
          )}
        </div>

        <button onClick={() => setUser(null)} className="btn-danger">
          Logout
        </button>
      </div>

      {/* DASHBOARD */}
      {view === "dashboard" && (
        <div className="card">
          <h2 className="title">📊 Licitaciones</h2>

          {tenders.map(t => (
            <div key={t.id} className="item">
              <p className="font-semibold">{t.title}</p>
              <p>Estado: {t.status}</p>
              <p>Presupuesto: ${t.budget}</p>

              {/* 👇 NUEVO: mostrar requisitos */}
              <div className="mt-2">
                <p className="text-sm font-semibold">Requisitos:</p>
                {t.requirements?.map((r, i) => (
                  <span key={i} className="text-xs mr-2 bg-gray-200 px-2 py-1 rounded">
                    {r}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* CREAR LICITACIÓN */}
      {view === "create" && user.role === "buyer" && (
        <CreateTender setTenders={setTenders} />
      )}

      {/* POSTULAR */}
      {view === "apply" && user.role === "supplier" && (
        <ApplyForm tenders={tenders} />
      )}

      {/* EVALUAR */}
      {view === "review" && user.role === "buyer" && (
        <Review applications={applications} tenders={tenders} />
      )}
    </div>
  )
}

/* ========================= */
/* 🔹 CREAR LICITACIÓN */
/* ========================= */
function CreateTender({ setTenders }) {
  const [title, setTitle] = useState("")
  const [budget, setBudget] = useState("")
  const [requirements, setRequirements] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()

    setTenders(prev => [
      ...prev,
      {
        id: Date.now(),
        title,
        budget,
        status: "DRAFT",
        requirements: requirements.split(",").map(r => r.trim())
      }
    ])

    setTitle("")
    setBudget("")
    setRequirements("")
  }

  return (
    <div className="card">
      <h2 className="title">🛠 Crear Licitación</h2>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          placeholder="Título"
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="input"
        />

        <input
          placeholder="Presupuesto"
          value={budget}
          onChange={e => setBudget(e.target.value)}
          className="input"
        />

        <input
          placeholder="Requisitos (separados por coma)"
          value={requirements}
          onChange={e => setRequirements(e.target.value)}
          className="input"
        />

        <button className="btn-success">Crear</button>
      </form>
    </div>
  )
}

/* ========================= */
/* 🔹 POSTULAR */
/* ========================= */
function ApplyForm({ tenders }) {
  const [file, setFile] = useState(null)
  const [selectedTender, setSelectedTender] = useState("")

  return (
    <div className="card">
      <h2 className="title">📄 Postular a Licitación</h2>

      <select
        className="input mb-3"
        value={selectedTender}
        onChange={(e) => setSelectedTender(e.target.value)}
      >
        <option value="">Seleccionar licitación</option>
        {tenders.map(t => (
          <option key={t.id} value={t.title}>
            {t.title}
          </option>
        ))}
      </select>

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
        className="mb-3"
      />

      {file && <p className="text-sm">Archivo: {file.name}</p>}

      <button className="btn-success mt-3">
        Enviar Postulación
      </button>
    </div>
  )
}

/* ========================= */
/* 🔹 EVALUAR */
/* ========================= */
function Review({ applications, tenders, setApplications }) {

  const updateStatus = (id, newStatus) => {
    setApplications(prev =>
      prev.map(a =>
        a.id === id
          ? { ...a, status: newStatus, resolvedAt: new Date() }
          : a
      )
    )
  }

  const getStatusStyle = (status) => {
    switch (status) {
      case "APPROVED":
        return "bg-green-100 text-green-700 border-green-200"
      case "REJECTED":
        return "bg-red-100 text-red-700 border-red-200"
      default:
        return "bg-yellow-100 text-yellow-700 border-yellow-200"
    }
  }

  return (
    <div className="card">
      <h2 className="title">🔍 Evaluar Proveedores</h2>

      {applications.map(a => {
        const tender = tenders.find(t => t.title === a.tender)

        return (
          <div key={a.id} className="item hover:shadow-md transition">

            {/* HEADER */}
<div className="flex justify-between items-center border-b pb-2 mb-2">
  <p className="font-semibold">{a.company}</p>

  <span className={`badge ${
    a.status === "APPROVED"
      ? "badge-green"
      : a.status === "REJECTED"
      ? "badge-red"
      : "badge-yellow"
  }`}>
    {a.status}
  </span>
</div>

            <p className="text-sm text-gray-500 mt-1">{a.tender}</p>

            {/* SCORE */}
            <div className="mt-2 text-sm">
              <span className="font-medium">Score:</span> {a.score}
            </div>

            {/* REQUISITOS */}
            <div className="mt-3">
              <p className="text-sm font-medium text-gray-700 mb-1">
                Requisitos evaluados:
              </p>

              <div className="space-y-1">
                {tender?.requirements.map((req, i) => (
                  <label key={i} className="flex items-center gap-2 text-sm text-gray-600">
                    <input type="checkbox" className="accent-blue-500" />
                    {req}
                  </label>
                ))}
              </div>
            </div>

            {/* ACCIONES */}
            {a.status === "UNDER_REVIEW" ? (
              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => updateStatus(a.id, "APPROVED")}
                  className="btn-success flex-1"
                >
                  Aprobar
                </button>

                <button
                  onClick={() => updateStatus(a.id, "REJECTED")}
                  className="btn-danger flex-1"
                >
                  Rechazar
                </button>
              </div>
            ) : (
              <p className="text-xs text-gray-400 mt-4 italic">
                ✔ Resolución finalizada
              </p>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default App