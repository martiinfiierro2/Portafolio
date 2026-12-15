// Solo configura el fondo. La tipografía y los colores de la interfaz siguen en styles/tokens.css.
export const background = {
  themes: {
    light: {
      surface: "radial-gradient(circle at 50% 35%, #f5f5f9 0%, #e4e4ec 100%)",
      grainOpacity: 0.44, // Intensidad del grano base: 0 = invisible, 1 = máximo.
      grainBlend: "multiply",
      glowColor: "rgba(255,255,255,0.383)", // Luz suave alrededor del puntero.
      trailColor: [234, 88, 12], // RGB de los granos iluminados.
      trailAlpha: 215, // Opacidad de esos granos: 0–255.
    },
    dark: {
      surface: "radial-gradient(circle at 50% 35%, #30323a 0%, #22242a 100%)",
      grainOpacity: 0.36,
      grainBlend: "overlay",
      glowColor: "rgba(255,255,255,0.063)",
      trailColor: [251, 146, 60],
      trailAlpha: 235,
    },
  },
  grain: {
    scale: 1, // Mayor valor = grano más grande, tanto en el fondo como en la estela.
    octaves: 3,
    seed: 1, // Cambia la distribución del ruido estático.
    alphaContrast: 1.45,
    alphaOffset: -0.18,
    tileSize: 50,
  },
  glowRadius: 16, // Radio de la luz ambiental, en píxeles.
  trail: {
    diameter: 30, // Diámetro de la cabeza de la estela, en píxeles.
    softness: 0.8, // Suavidad del borde: 0–1.
    nodes: 18, // Más nodos = cola más larga y más trabajo de dibujo.
    headFollow: 0.58, // 0–1: mayor valor = respuesta más rápida.
    firstNodeFollow: 0.65,
    nodeFollow: 0.34,
  },
  maxPixelRatio: 2, // Límite de resolución para controlar el coste de dibujo.
};
