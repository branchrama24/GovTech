export default function Preparacion() {
  return (
    <div className="space-y-8">

      {/* 🔹 Título */}
      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          Preparación de Propuesta
        </h1>
        <p className="text-slate-500 mt-1">
          Automatización del armado técnico y económico
        </p>
      </div>

      {/* 🔹 Steps */}
      <div className="flex items-center justify-between bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
        {["Datos", "Requisitos", "Propuesta", "Exportar"].map((step, i) => (
          <div key={i} className="flex-1 text-center relative">

            <div className="w-10 h-10 mx-auto rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold shadow">
              {i + 1}
            </div>

            <p className="text-sm mt-2 text-slate-600">{step}</p>

            {/* línea */}
            {i < 3 && (
              <div className="absolute top-5 right-0 w-full h-[2px] bg-slate-200 -z-10"></div>
            )}
          </div>
        ))}
      </div>

      {/* 🔹 Grid principal */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* 📄 Formulario */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
          <h2 className="text-lg font-semibold text-slate-700">
            Datos de la Licitación
          </h2>

          <input
            className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Nombre de la licitación"
          />

          <input
            className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Organismo"
          />

          <input
            className="w-full border border-slate-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Monto estimado"
          />

          <textarea
            className="w-full border border-slate-300 rounded-lg px-4 py-2 h-24 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Descripción del proyecto"
          />

          <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition">
            Guardar información
          </button>
        </div>

        {/* ⚠️ Validaciones */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
          <h2 className="text-lg font-semibold text-slate-700">
            Validación
          </h2>

          <div className="flex justify-between text-sm">
            <span className="text-slate-600">Documentación completa</span>
            <span className="text-emerald-500 font-semibold">✔</span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-slate-600">Capacidad técnica</span>
            <span className="text-yellow-500 font-semibold">⚠</span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-slate-600">Requisitos legales</span>
            <span className="text-red-500 font-semibold">✖</span>
          </div>
        </div>
      </div>

      {/* 🔹 Generación */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-700">
            Generar Propuesta
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            Crear documento técnico y económico automáticamente
          </p>
        </div>

        <button className="bg-emerald-600 text-white px-6 py-2 rounded-lg hover:bg-emerald-700 transition">
          Generar
        </button>
      </div>

    </div>
  );
}