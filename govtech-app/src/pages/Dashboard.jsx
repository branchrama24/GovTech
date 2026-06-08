export default function Dashboard() {
  const cards = [
    { title: "Propuestas", value: 12 },
    { title: "En revisión", value: 5 },
    { title: "Observadas", value: 3, danger: true },
  ];

  return (
    <div className="bg-slate-100 min-h-screen p-6">

      {/* 🔹 Title */}
      <h1 className="text-3xl font-bold text-slate-800 mb-8">
        Dashboard
      </h1>

      {/* 🔹 CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {cards.map((card, i) => (
          <div
            key={i}
            className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border border-slate-200"
          >
            <p className="text-slate-500 text-sm font-medium">
              {card.title}
            </p>

            <h2
              className={`text-4xl font-bold mt-2 ${
                card.danger ? "text-red-500" : "text-slate-800"
              }`}
            >
              {card.value}
            </h2>

            {/* indicador */}
            <div className="mt-4 h-2 bg-slate-200 rounded-full overflow-hidden">
              <div
                className={`h-2 rounded-full transition-all duration-500 ${
                  card.danger
                    ? "bg-red-500 w-[40%]"
                    : "bg-emerald-500 w-[70%]"
                }`}
              />
            </div>
          </div>
        ))}
      </div>

      {/* 🔹 ALERTAS */}
      <div className="bg-red-50 border border-red-200 p-5 rounded-2xl mb-8 shadow-sm">
        <h3 className="font-semibold text-red-700 mb-3 flex items-center gap-2">
          ⚠️ Alertas recientes
        </h3>

        <ul className="text-sm text-red-600 space-y-2">
          <li>• 2 propuestas con documentación incompleta</li>
          <li>• 1 proveedor supera presupuesto</li>
        </ul>
      </div>

      {/* 🔹 RESUMEN */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h3 className="font-semibold text-slate-700 mb-6">
          Estado general del proceso
        </h3>

        <div className="space-y-6 text-sm">

          {/* progreso 1 */}
          <div>
            <div className="flex justify-between mb-1">
              <p className="text-slate-600">Evaluación completada</p>
              <span className="text-slate-500">65%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div className="bg-emerald-500 h-2 rounded-full w-[65%]" />
            </div>
          </div>

          {/* progreso 2 */}
          <div>
            <div className="flex justify-between mb-1">
              <p className="text-slate-600">Cumplimiento promedio</p>
              <span className="text-slate-500">78%</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div className="bg-blue-500 h-2 rounded-full w-[78%]" />
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}