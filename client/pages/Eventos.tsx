import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Status } from "@/data/mock";
import { useCurrentUser } from "@/hooks/use-current-user";
import { useEvents } from "@/hooks/use-events";

function StatusBadge({ status }: { status: Status }) {
  const map: Record<Status, string> = {
    Confirmado: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
    Pendente: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
    Cancelado: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
  };
  return <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${map[status]}`}>{status}</span>;
}

export default function Eventos() {
  const navigate = useNavigate();
  const { currentUser } = useCurrentUser();
  const { eventos: baseEventos } = useEvents();
  const isStudent = currentUser?.cargo === "Aluno";

  const [q, setQ] = useState("");
  const [status, setStatus] = useState<"" | Status>("");
  const [responsavel, setResponsavel] = useState("");
  const [data, setData] = useState("");

  const eventos = useMemo(() => {
    return baseEventos.filter((e) =>
      (!q || e.titulo.toLowerCase().includes(q.toLowerCase())) &&
      (!status || e.status === status) &&
      (!responsavel || e.responsavel.toLowerCase().includes(responsavel.toLowerCase())) &&
      (!data || e.data === data)
    );
  }, [q, status, responsavel, data]);

  return (
    <div className="space-y-3 sm:space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-3">
        <div>
          <h2 className="text-lg sm:text-xl font-semibold">{isStudent ? "Meus Eventos" : "Eventos"}</h2>
          <p className="text-xs sm:text-sm text-muted-foreground">{isStudent ? "Eventos do seu curso" : "Gerencie os eventos acadêmicos"}</p>
        </div>
        {!isStudent && (
          <button onClick={() => navigate("/eventos/novo")} className="inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium hover:opacity-95 w-full sm:w-auto">+ Novo Evento</button>
        )}
      </div>

      <div className="rounded-lg sm:rounded-xl border bg-card p-3 sm:p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
          <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Buscar por título" className="rounded-md border px-2 sm:px-3 py-2 text-xs sm:text-sm bg-background" />
          <select value={status} onChange={(e)=>setStatus(e.target.value as any)} className="rounded-md border px-2 sm:px-3 py-2 text-xs sm:text-sm bg-background">
            <option value="">Todos os status</option>
            <option>Confirmado</option>
            <option>Pendente</option>
            <option>Cancelado</option>
          </select>
          <input value={responsavel} onChange={(e)=>setResponsavel(e.target.value)} placeholder="Responsável" className="rounded-md border px-2 sm:px-3 py-2 text-xs sm:text-sm bg-background" />
          <input type="date" value={data} onChange={(e)=>setData(e.target.value)} className="rounded-md border px-2 sm:px-3 py-2 text-xs sm:text-sm bg-background" />
        </div>
      </div>

      <div className="hidden sm:block overflow-auto rounded-lg sm:rounded-xl border">
        <table className="w-full text-xs sm:text-sm">
          <thead className="bg-secondary text-left">
            <tr>
              <th className="p-2 sm:p-3 font-medium">Título</th>
              <th className="p-2 sm:p-3 font-medium">Data</th>
              <th className="p-2 sm:p-3 font-medium">Responsável</th>
              <th className="p-2 sm:p-3 font-medium">Status</th>
              {!isStudent && <th className="p-2 sm:p-3 font-medium text-right">Ações</th>}
            </tr>
          </thead>
          <tbody>
            {eventos.map((e)=> (
              <tr key={e.id} className="border-t hover:bg-secondary/50">
                <td className="p-2 sm:p-3">{e.titulo}</td>
                <td className="p-2 sm:p-3">{new Date(e.data).toLocaleDateString()}</td>
                <td className="p-2 sm:p-3">{e.responsavel}</td>
                <td className="p-2 sm:p-3"><StatusBadge status={e.status} /></td>
                {!isStudent && (
                  <td className="p-2 sm:p-3 text-right">
                    <Link to={`/eventos/${e.id}/editar`} className="text-primary hover:underline text-xs sm:text-sm">Editar</Link>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="sm:hidden space-y-2">
        {eventos.map((e) => (
          <div key={e.id} className="rounded-lg border bg-card p-3">
            <div className="flex flex-col gap-2">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-medium text-sm truncate">{e.titulo}</h3>
                <StatusBadge status={e.status} />
              </div>
              <p className="text-xs text-muted-foreground">
                <strong>Data:</strong> {new Date(e.data).toLocaleDateString()}
              </p>
              <p className="text-xs text-muted-foreground">
                <strong>Responsável:</strong> {e.responsavel}
              </p>
              {!isStudent && (
                <Link to={`/eventos/${e.id}/editar`} className="text-primary hover:underline text-xs font-medium">
                  Editar Evento
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
