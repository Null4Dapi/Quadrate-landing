import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

test("la estructura del App Router contiene las rutas principales /, /about y /demo", () => {
  const rutas = [
    "app/layout.tsx",
    "app/page.tsx",
    "app/about/page.tsx",
    "app/demo/page.tsx",
    "app/demo/loading.tsx",
    "app/providers.tsx",
  ];
  for (const ruta of rutas) {
    assert.equal(fs.existsSync(path.join(ROOT, ruta)), true, `Falta la ruta ${ruta}`);
  }
});

test("app/globals.css respeta el orden CSS de @import antes de @font-face para Turbopack", () => {
  const cssSinComentarios = fs
    .readFileSync(path.join(ROOT, "app/globals.css"), "utf8")
    .replace(/\/\*[\s\S]*?\*\//g, "");
  const ultimoImport = cssSinComentarios.lastIndexOf("@import ");
  const primerFontFace = cssSinComentarios.indexOf("@font-face");
  assert.ok(ultimoImport > -1, "Debe contener directivas @import");
  assert.ok(primerFontFace > -1, "Debe declarar @font-face para Satoshi");
  assert.ok(
    ultimoImport < primerFontFace,
    "Todas las reglas @import deben preceder a @font-face"
  );
});

test("los assets reales del Hero, Caseta y tipografía Satoshi existen en public/assets sin mockups antiguos", () => {
  const assetsReales = [
    "public/assets/logo.webp",
    "public/assets/app-screen-hero.webp",
    "public/assets/app-screen-checkin.webp",
    "public/assets/app-screen-aforo.webp",
    "public/assets/app-screen-cupones.webp",
    "public/assets/qr-credencial.webp",
    "public/assets/fonts/Satoshi-Variable.woff2",
  ];
  for (const asset of assetsReales) {
    assert.equal(fs.existsSync(path.join(ROOT, asset)), true, `Falta el asset ${asset}`);
  }
  const mockupsAntiguos = [
    "public/assets/caseta-mockup-checkin.svg",
    "public/assets/caseta-mockup-aforo.svg",
    "public/assets/caseta-mockup-valle.svg",
    "public/assets/mockup-iphone-lado.webp",
  ];
  for (const antiguo of mockupsAntiguos) {
    assert.equal(fs.existsSync(path.join(ROOT, antiguo)), false, `Debe eliminarse el recurso antiguo ${antiguo}`);
  }
});

test("el store Zustand usa partialize para persistir solo theme", () => {
  const store = fs.readFileSync(path.join(ROOT, "app/store/appStore.ts"), "utf8");
  assert.match(store, /partialize:\s*\(state\)\s*=>\s*\(\{\s*theme:\s*state\.theme\s*\}\)/);
});

test("el WebSocket de /demo usa ref para pausa y evita reconexiones innecesarias", () => {
  const liveApp = fs.readFileSync(
    path.join(ROOT, "app/components/demo/QuadrateLiveApp.tsx"),
    "utf8"
  );
  assert.match(liveApp, /estaPausadoRef/);
  assert.match(liveApp, /NEXT_PUBLIC_WS_URL/);
  assert.match(liveApp, /extraerAforoEnVivo/);
  assert.match(liveApp, /aplicarAforoEnVivo/);
});

test("la telemetría WS usa config/destino.json como respaldo /ws-telemetria y actualiza tarjetas", () => {
  const destino = JSON.parse(
    fs.readFileSync(path.join(ROOT, "config/destino.json"), "utf8")
  );
  const telemetria = fs.readFileSync(
    path.join(ROOT, "app/features/catalog/telemetria.ts"),
    "utf8"
  );
  const catalogo = fs.readFileSync(
    path.join(ROOT, "app/components/demo/CatalogoRemoto.tsx"),
    "utf8"
  );
  assert.match(destino.wsUrl, /^wss:\/\/.+\/ws$/);
  assert.match(telemetria, /\/ws-telemetria/);
  assert.match(telemetria, /destino\.json/);
  assert.match(telemetria, /plazasDisponibles/);
  assert.match(catalogo, /aplicarAforoEnVivo/);
});

test("el catálogo local y el hook TanStack Query están configurados con staleTime de 2 minutos", () => {
  const hook = fs.readFileSync(
    path.join(ROOT, "app/features/catalog/useCocheras.ts"),
    "utf8"
  );
  assert.match(hook, /1000 \* 60 \* 2/);
  assert.match(hook, /placeholderData/);
});
