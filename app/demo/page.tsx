import type { Metadata } from "next";
import { QuadrateLiveApp } from "../components/demo/QuadrateLiveApp";
import "./demo.css";

export const metadata: Metadata = {
  title: "Plataforma en Vivo",
  description:
    "Catálogo interactivo de playas de estacionamiento en Lima Metropolitana, simulador de tarifa por fracción y telemetría en tiempo real.",
};

export default function DemoPage() {
  return (
    <section id="vista-live" className="quadrate-live">
      <QuadrateLiveApp />
    </section>
  );
}
