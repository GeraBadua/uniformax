const cotizaciones = [
  { empresa: "Grupo Lumen", tipo: "Laboral", cantidad: "120", personalizacion: "Logo y bordado", estado: "En revision" },
  { empresa: "Clinica Santa", tipo: "Medico", cantidad: "80", personalizacion: "Logo", estado: "Respondida" },
  { empresa: "Colegio Prisma", tipo: "Escolar", cantidad: "200", personalizacion: "Nombre", estado: "En revision" },
  { empresa: "Chef Lab", tipo: "Gourmet", cantidad: "45", personalizacion: "Logo", estado: "En revision" },
  { empresa: "Sport Max", tipo: "Playeras", cantidad: "150", personalizacion: "Numero", estado: "Respondida" },
  { empresa: "Factory Lab", tipo: "Laboral", cantidad: "60", personalizacion: "Sin personalizacion", estado: "Pendiente" },
];

export default function AdminCotizacionesClient() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-brand-navy">Cotizaciones</h1>
        <p className="text-sm text-brand-navy/60">
          Gestiona solicitudes de cotizacion pendientes.
        </p>
      </header>

      <div className="overflow-x-auto rounded-3xl border border-brand-navy/10 bg-white shadow-sm">
        <table className="min-w-[700px] w-full text-left text-sm">
          <thead className="bg-brand-navy/5 text-xs uppercase tracking-[0.2em] text-brand-navy/60">
            <tr>
              <th className="px-4 py-3">Empresa</th>
              <th className="px-4 py-3">Tipo</th>
              <th className="px-4 py-3">Cantidad</th>
              <th className="px-4 py-3">Personalizacion</th>
              <th className="px-4 py-3">Estado</th>
              <th className="px-4 py-3">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {cotizaciones.map((cotizacion, idx) => (
              <tr key={`${cotizacion.empresa}-${idx}`} className="border-t border-brand-navy/10">
                <td className="px-4 py-3 font-semibold text-brand-navy">
                  {cotizacion.empresa}
                </td>
                <td className="px-4 py-3 text-brand-navy/60">
                  {cotizacion.tipo}
                </td>
                <td className="px-4 py-3 text-brand-navy/60">
                  {cotizacion.cantidad}
                </td>
                <td className="px-4 py-3 text-brand-navy/60">
                  {cotizacion.personalizacion}
                </td>
                <td className="px-4 py-3 text-brand-navy/60">
                  {cotizacion.estado}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      className="rounded-full border border-brand-navy/10 px-3 py-1 text-xs font-semibold text-brand-navy/60"
                    >
                      Ver
                    </button>
                    <button
                      type="button"
                      className="rounded-full border border-brand-navy/10 px-3 py-1 text-xs font-semibold text-brand-navy/60"
                    >
                      Responder
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
