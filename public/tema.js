// Aplica el tema guardado antes de que se pinte la página, para que no parpadee al cargar.
// Va en un archivo propio (no en línea en index.html) porque la CSP de vercel.json bloquea los scripts en línea.
let portfolioTheme;
try { portfolioTheme = localStorage.getItem("mf-theme"); } catch { /* Sin almacenamiento: tema claro. */ }
if (portfolioTheme !== "dark" && portfolioTheme !== "light") portfolioTheme = "light";
document.documentElement.dataset.theme = portfolioTheme;
document.documentElement.style.colorScheme = portfolioTheme;
document.documentElement.style.backgroundColor = portfolioTheme === "dark" ? "#1e2430" : "#f1f1f4";
