/**
 * Build Script: Protege y ofusca el Generador de Rutogramas DTM de Focus HSE
 * Genera:
 *   1) index.html (raíz) -> Versión web protegida para GitHub Pages (GA4 + Clarity + JS ofuscado)
 *   2) dist/DISTRIBUIBLE_USB/ABRIR_PANORAMA_RIESGOS_RUTA.html -> Versión USB 100% offline (ofuscada, logo Base64, sin analítica externa)
 *   3) dist/PANORAMA_RIESGOS_RUTA_DISTRIBUIBLE_USB.zip -> Paquete comprimido listo para distribución USB
 */
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");
const JavaScriptObfuscator = require("javascript-obfuscator");

const BASE_DIR = path.join(__dirname, "..");
const SRC_DIR = path.join(BASE_DIR, "src_dev");
const DIST_DIR = path.join(BASE_DIR, "dist");
const USB_DIR = path.join(DIST_DIR, "DISTRIBUIBLE_USB");

const OUT_WEB_HTML = path.join(BASE_DIR, "index.html");
const OUT_USB_HTML = path.join(USB_DIR, "ABRIR_PANORAMA_RIESGOS_RUTA.html");
const OUT_USB_ZIP = path.join(DIST_DIR, "PANORAMA_RIESGOS_RUTA_DISTRIBUIBLE_USB.zip");

const SCRIPT_FILES = [
  "js/constants.js",
  "js/tracker.js",
  "js/engine.js",
  "js/export.js",
  "js/pdf.js",
  "app.js"
];

function fileToDataUri(relPath) {
  const absPath = path.join(BASE_DIR, ...relPath.split("/"));
  if (!fs.existsSync(absPath)) {
    throw new Error(`Asset no encontrado: ${absPath}`);
  }
  const b64 = fs.readFileSync(absPath).toString("base64");
  return `data:image/png;base64,${b64}`;
}

function main() {
  console.log("Iniciando compilacion protegida y ofuscacion — Rutograma DTM (Focus HSE)...");

  const srcHtml = fs.readFileSync(path.join(SRC_DIR, "index.html"), "utf8");
  const srcCss = fs.readFileSync(path.join(SRC_DIR, "styles.css"), "utf8");
  const scriptSources = SCRIPT_FILES.map((rel) => fs.readFileSync(path.join(SRC_DIR, rel), "utf8"));

  // Proteccion anti-inspeccion inteligente:
  // Permite clic derecho y copiar/pegar en inputs/textareas, bloquea inspeccion en el resto + F12/Ctrl+U/Ctrl+S/Ctrl+Shift+I/J/C
  const smartAntiCopyGuard = `
(function() {
  function isEditableTarget(el) {
    return Boolean(el && el.closest && el.closest('input, textarea, select, [contenteditable="true"]'));
  }

  document.addEventListener('contextmenu', function(e) {
    if (isEditableTarget(e.target)) return;
    e.preventDefault();
    return false;
  }, { capture: true });

  document.addEventListener('keydown', function(e) {
    var k = (e.key || '').toLowerCase();
    if (
      e.key === 'F12' ||
      (e.ctrlKey && !e.shiftKey && (k === 'u' || k === 's')) ||
      (e.ctrlKey && e.shiftKey && (k === 'i' || k === 'j' || k === 'c'))
    ) {
      e.preventDefault();
      return false;
    }
  }, { capture: true });
})();
`;

  const combinedJs = [smartAntiCopyGuard, ...scriptSources].join("\n;\n");
  console.log(`JavaScript fuente combinado: ${(combinedJs.length / 1024).toFixed(1)} KB`);

  // Validar sintaxis antes de ofuscar
  new vm.Script(combinedJs);

  console.log("Ofuscando logica DTM, rastreador GPS, validador de alturas y motor PDF/Excel...");
  const obfuscatedJs = JavaScriptObfuscator.obfuscate(combinedJs, {
    compact: true,
    controlFlowFlattening: false,
    deadCodeInjection: false,
    debugProtection: false,
    disableConsoleOutput: true,
    identifierNamesGenerator: "hexadecimal",
    numbersToExpressions: true,
    renameGlobals: false,
    selfDefending: false,
    simplify: true,
    splitStrings: true,
    splitStringsChunkLength: 10,
    stringArray: true,
    stringArrayCallsTransform: true,
    stringArrayEncoding: ["base64"],
    stringArrayThreshold: 0.8,
    transformObjectKeys: true
  }).getObfuscatedCode();

  // Validar sintaxis del codigo ya ofuscado
  new vm.Script(obfuscatedJs);
  console.log(`JavaScript ofuscado validado: ${(obfuscatedJs.length / 1024).toFixed(1)} KB`);

  const legalHeader = `<!--
================================================================================
  GENERADOR DE PANORAMAS DE RIESGOS VIALES / RUTOGRAMAS DTM — FOCUS HSE
  Dirección Técnica: Nelson Adrián Arca Godoy (Ingeniero Químico - CIP 182479)
  COPYRIGHT © 2026 FOCUS HSE. TODOS LOS DERECHOS RESERVADOS.
  Queda estrictamente prohibida la copia, clonación, ingeniería inversa o
  redistribución comercial no autorizada del código fuente y algoritmos.
================================================================================
-->\n`;

  const cssLinkTag = '<link rel="stylesheet" href="styles.css">';
  const scriptsBlockPattern =
    /\s*<script src="js\/constants\.js"><\/script>\s*<script src="js\/tracker\.js"><\/script>\s*<script src="js\/engine\.js"><\/script>\s*<script src="js\/export\.js"><\/script>\s*<script src="js\/pdf\.js"><\/script>\s*<script src="app\.js"><\/script>/;

  if (!srcHtml.includes(cssLinkTag)) {
    throw new Error('No se encontro <link rel="stylesheet" href="styles.css"> en src_dev/index.html');
  }
  if (!scriptsBlockPattern.test(srcHtml)) {
    throw new Error("No se encontro el bloque de scripts esperado en src_dev/index.html");
  }

  // ==================== 1. PRODUCCION WEB (GitHub Pages: index.html) ====================
  let webHtml = srcHtml
    .replace(cssLinkTag, `<style>\n${srcCss}\n    </style>`)
    .replace(scriptsBlockPattern, `\n    <script>\n${obfuscatedJs}\n    </script>`);

  webHtml = legalHeader + webHtml;
  fs.writeFileSync(OUT_WEB_HTML, webHtml, "utf8");
  console.log(`Web protegida generada (GitHub Pages): ${OUT_WEB_HTML} (${(webHtml.length / 1024).toFixed(1)} KB)`);

  // ==================== 2. PAQUETE USB 100% OFFLINE (OFUSCADO + LOGO BASE64) ====================
  fs.mkdirSync(USB_DIR, { recursive: true });
  const logoDataUri = fileToDataUri("assets/focus-hse-logo.png");

  // Quitar bloque de analitica externa en version USB offline
  let usbHtml = srcHtml.replace(/\s*<!-- ANALYTICS_START -->[\s\S]*?<!-- ANALYTICS_END -->\s*/g, "\n");
  usbHtml = usbHtml.replaceAll('src="assets/focus-hse-logo.png"', `src="${logoDataUri}"`);

  // Inyectar override de logo Base64 para el encabezado del PDF offline sin depender de carpeta assets/
  const usbCombinedJs = [
    smartAntiCopyGuard,
    ...scriptSources.map((s) => s.replaceAll('"assets/focus-hse-logo.png"', JSON.stringify(logoDataUri)))
  ].join("\n;\n");

  const usbObfuscatedJs = JavaScriptObfuscator.obfuscate(usbCombinedJs, {
    compact: true,
    controlFlowFlattening: false,
    deadCodeInjection: false,
    debugProtection: false,
    disableConsoleOutput: true,
    identifierNamesGenerator: "hexadecimal",
    numbersToExpressions: true,
    renameGlobals: false,
    selfDefending: false,
    simplify: true,
    splitStrings: true,
    splitStringsChunkLength: 10,
    stringArray: true,
    stringArrayCallsTransform: true,
    stringArrayEncoding: ["base64"],
    stringArrayThreshold: 0.8,
    transformObjectKeys: true
  }).getObfuscatedCode();

  new vm.Script(usbObfuscatedJs);

  usbHtml = usbHtml
    .replace(cssLinkTag, `<style>\n${srcCss}\n    </style>`)
    .replace(scriptsBlockPattern, `\n    <script>\n${usbObfuscatedJs}\n    </script>`);

  usbHtml = legalHeader + usbHtml;
  fs.writeFileSync(OUT_USB_HTML, usbHtml, "utf8");
  console.log(`USB offline protegido generado:       ${OUT_USB_HTML} (${(usbHtml.length / 1024).toFixed(1)} KB)`);

  const leeme = [
    "FOCUS HSE — GENERADOR DE PANORAMAS DE RIESGOS VIALES / RUTOGRAMAS DTM (v2.2) - DISTRIBUIBLE USB",
    "",
    "1. Abra ABRIR_PANORAMA_RIESGOS_RUTA.html con doble clic (no requiere instalacion ni permisos de administrador).",
    "2. Paso 1 (Movimiento): registre Operadora, Lote/Yacimiento, Equipo y dimensiones criticas del convoy para validacion automatica de alturas libres.",
    "3. Paso 2 (Puntos y Mapa): use Mapa Vial o Satelite, grabe su recorrido con el GPS embebido, o haga clic en un punto para editarlo en 2 pestanas limpias.",
    "4. Fotos: la foto principal aplica a Ida y Retorno; opcionalmente puede cargar una foto especifica de Retorno en Opciones avanzadas.",
    "5. Paso 4 (Documento): alterne entre Ida, Retorno o Entre pozos, exporte a Excel/CSV o imprima PDF en A4 Horizontal (active graficos de fondo).",
    "",
    "Focus HSE | Nelson Adrian Arca Godoy — Ing. Quimico CIP 182479 / Tec. H&S Mat. TEC 02973 | arcagodoy@gmail.com",
    ""
  ].join("\n");
  fs.writeFileSync(path.join(USB_DIR, "LEEME.txt"), leeme, "utf8");
  fs.copyFileSync(path.join(BASE_DIR, "README.md"), path.join(USB_DIR, "README.md"));

  execFileSync("python", [
    "-c",
    "import os, zipfile; " +
      `usb_dir = r'${USB_DIR}'; out_zip = r'${OUT_USB_ZIP}'; ` +
      "zf = zipfile.ZipFile(out_zip, 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=9); " +
      "[zf.write(os.path.join(usb_dir, f), os.path.join('DISTRIBUIBLE_USB', f)) for f in sorted(os.listdir(usb_dir)) if os.path.isfile(os.path.join(usb_dir, f))]; " +
      "zf.close()"
  ]);
  const zipKb = fs.statSync(OUT_USB_ZIP).size / 1024;
  console.log(`Paquete ZIP USB generado:             ${OUT_USB_ZIP} (${zipKb.toFixed(1)} KB)`);
}

main();
