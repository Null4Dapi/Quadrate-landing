"use client";

import type { ReactNode } from "react";

export interface ContenedorLiveProps {
  titulo: string;
  subtitulo: string;
  monitor?: ReactNode;
  children: ReactNode;
  panelDetalle?: ReactNode;
  feedTelemetria?: ReactNode;
}

export function ContenedorLive({
  titulo,
  subtitulo,
  monitor,
  children,
  panelDetalle,
  feedTelemetria,
}: ContenedorLiveProps) {
  return (
    <div className="quadrate-live__container">
      <header className="quadrate-live__header">
        <div className="quadrate-live__header-textos">
          <h1 className="quadrate-live__titulo">{titulo}</h1>
          <p className="quadrate-live__subtitulo">{subtitulo}</p>
        </div>
        {monitor && <div className="quadrate-live__header-monitor">{monitor}</div>}
      </header>

      <div className="quadrate-live__layout">
        <div className="quadrate-live__principal">{children}</div>
        {panelDetalle && <div className="quadrate-live__secundario">{panelDetalle}</div>}
      </div>

      {feedTelemetria}
    </div>
  );
}
