import BotonFavorito from "./BotonFavorito";

export interface DatosCochera {
  readonly id: number;
  readonly nombre: string;
  readonly distrito: string;
  readonly direccion: string;
  readonly tarifaHora: number;
  readonly plazasDisponibles: number;
  readonly aforoTotal: number;
  readonly estadoOperativo: "disponible" | "fluido" | "demanda" | "critico";
  readonly tiempoPromedioAccesoMin: number;
  readonly imagenUrl?: string;
}

interface TarjetaCocheraProps {
  readonly cochera: DatosCochera;
}

const ETIQUETAS_ESTADO: Record<string, { texto: string; clase: string }> = {
  disponible: { texto: "Espacios Libres", clase: "tarjeta-cochera__badge--verde" },
  fluido: { texto: "Aforo Fluido", clase: "tarjeta-cochera__badge--celeste" },
  demanda: { texto: "Alta Demanda", clase: "tarjeta-cochera__badge--ambar" },
  critico: { texto: "Últimas Plazas", clase: "tarjeta-cochera__badge--rojo" }
};

export default function TarjetaCochera({ cochera }: TarjetaCocheraProps) {
  const ocupacionPorcentaje = Math.round(
    ((cochera.aforoTotal - cochera.plazasDisponibles) / cochera.aforoTotal) * 100
  );
  const estado = ETIQUETAS_ESTADO[cochera.estadoOperativo] || ETIQUETAS_ESTADO.fluido;

  return (
    <article className="tarjeta-cochera" aria-labelledby={`cochera-titulo-${cochera.id}`}>
      <header className="tarjeta-cochera__encabezado">
        <div className="tarjeta-cochera__titular">
          <span className="tarjeta-cochera__distrito">{cochera.distrito}</span>
          <h3 className="tarjeta-cochera__nombre" id={`cochera-titulo-${cochera.id}`}>
            {cochera.nombre}
          </h3>
          <p className="tarjeta-cochera__direccion">{cochera.direccion}</p>
        </div>
        <span className={`tarjeta-cochera__badge ${estado.clase}`}>
          {estado.texto}
        </span>
      </header>

      <div className="tarjeta-cochera__metricas">
        <div className="tarjeta-cochera__metrica-item">
          <span className="tarjeta-cochera__metrica-etiqueta">Tarifa / Hora</span>
          <span className="tarjeta-cochera__metrica-valor">S/ {cochera.tarifaHora.toFixed(2)}</span>
        </div>
        <div className="tarjeta-cochera__metrica-item">
          <span className="tarjeta-cochera__metrica-etiqueta">Plazas Libres</span>
          <span className="tarjeta-cochera__metrica-valor tarjeta-cochera__metrica-valor--exito">
            {cochera.plazasDisponibles} / {cochera.aforoTotal}
          </span>
        </div>
        <div className="tarjeta-cochera__metrica-item">
          <span className="tarjeta-cochera__metrica-etiqueta">Ocupación</span>
          <span className="tarjeta-cochera__metrica-valor">{ocupacionPorcentaje}%</span>
        </div>
        <div className="tarjeta-cochera__metrica-item">
          <span className="tarjeta-cochera__metrica-etiqueta">Acceso estimado</span>
          <span className="tarjeta-cochera__metrica-valor">~{cochera.tiempoPromedioAccesoMin} min</span>
        </div>
      </div>

      <footer className="tarjeta-cochera__acciones">
        {/* Client Component puntual inyectado en el Server Component */}
        <BotonFavorito
          cocheraId={cochera.id}
          nombreCochera={cochera.nombre}
          contadorInicial={110 + cochera.id * 18}
        />
        <span className="tarjeta-cochera__garita-estado">
          Garita QR activa
        </span>
      </footer>
    </article>
  );
}
