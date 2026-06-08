export default function Revision() {
  return (
    <div className="bg-slate-100 min-h-screen p-6">

      {/* 🔹 Title */}
      <h1 className="text-3xl font-bold text-slate-800 mb-8">
        Revisión de Propuestas
      </h1>

      {/* 🔹 RESUMEN */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
          <p className="text-sm text-slate-500">Propuestas</p>
          <h2 className="text-3xl font-bold text-slate-800 mt-1">2</h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
          <p className="text-sm text-slate-500">Cumplen</p>
          <h2 className="text-3xl font-bold text-emerald-600 mt-1">1</h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200">
          <p className="text-sm text-slate-500">Observadas</p>
          <h2 className="text-3xl font-bold text-red-500 mt-1">1</h2>
        </div>
      </div>

      {/* 🔹 ALERTAS */}
      <div className="bg-red-50 border border-red-200 p-5 rounded-2xl mb-8 shadow-sm">
        <h3 className="font-semibold text-red-700 mb-3 flex items-center gap-2">
          ⚠️ Alertas críticas
        </h3>

        <ul className="text-sm text-red-600 space-y-2">
          <li>• Empresa B: Falta certificado obligatorio</li>
        </ul>
      </div>

      {/* 🔹 TABLA PROVEEDORES */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 overflow-hidden mb-8">
        <h3 className="text-lg font-semibold text-slate-700 mb-4">
          Evaluación de Proveedores
        </h3>

        <table className="w-full text-sm">
          <thead className="bg-slate-100 text-left text-slate-600">
            <tr>
              <th className="p-3">Proveedor</th>
              <th className="p-3">Estado</th>
              <th className="p-3">Observaciones</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-b hover:bg-slate-50 transition">
              <td className="p-3 font-medium text-slate-700">Empresa A</td>
              <td className="p-3 text-emerald-600 font-semibold">
                ✔ Cumple
              </td>
              <td className="p-3 text-slate-500">-</td>
            </tr>

            <tr className="hover:bg-slate-50 transition">
              <td className="p-3 font-medium text-slate-700">Empresa B</td>
              <td className="p-3 text-red-500 font-semibold">
                ✖ No cumple
              </td>
              <td className="p-3 text-slate-500">
                Falta certificado
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* 🔹 CHECKLIST TDR */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h3 className="text-lg font-semibold text-slate-700 mb-6">
          Validación de Requisitos (TDR)
        </h3>

        <table className="w-full text-sm">
          <thead className="border-b text-slate-500">
            <tr>
              <th className="p-3 text-left">Requisito</th>
              <th className="text-left">Estado</th>
              <th className="text-left">Detalle</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-b">
              <td className="p-3 text-slate-700">
                Experiencia mínima 5 años
              </td>
              <td className="text-emerald-600 font-semibold">
                ✔ Cumple
              </td>
              <td className="text-slate-500">
                Presenta certificados
              </td>
            </tr>

            <tr>
              <td className="p-3 text-slate-700">
                Garantía obligatoria
              </td>
              <td className="text-red-500 font-semibold">
                ✖ No cumple
              </td>
              <td className="text-slate-500">
                Documento faltante
              </td>
            </tr>
          </tbody>
        </table>
      </div>

    </div>
  );
}