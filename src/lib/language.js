// Idioma de la web: lo decide la dirección. /en y lo que cuelga de ella va en inglés; el resto, en español.
// Se lee una vez por carga: el botón de idioma es un enlace normal a la misma página en el otro idioma.
// No importa nada de React para que scripts/audit-source.mjs pueda leer los datos desde Node.
export const language = /^\/en(\/|$)/.test(globalThis.location?.pathname ?? "/") ? "en" : "es";

// Prefijo de las rutas. El router lo añade y lo quita solo: los componentes siguen usando /proyectos, /sobre-mi…
export const basename = language === "en" ? "/en" : "";

// Dirección de una ruta («/proyectos») en el otro idioma.
export function otherLanguageHref(pathname) {
  if (language === "en") return pathname;
  return pathname === "/" ? "/en" : `/en${pathname}`;
}

// Textos a los que les falta un idioma. La auditoría los muestra y falla; en la web se ve el otro idioma.
export const missingTranslations = [];

// Recorre unos datos y cambia cada { es, en } por el texto del idioma actual. Lo demás se queda igual.
export function localize(value, path) {
  if (Array.isArray(value)) return value.map((item, index) => localize(item, `${path}[${index}]`));
  if (value === null || typeof value !== "object") return value;
  if ("es" in value || "en" in value) {
    if (!value.es || !value.en) missingTranslations.push(`${path} (falta ${value.es ? "en" : "es"})`);
    return value[language] || value.es || value.en;
  }
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, localize(item, `${path}.${key}`)]));
}
