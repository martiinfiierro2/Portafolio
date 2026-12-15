// Logos de las tecnologías que aparecen en la cabecera de cada ficha (technologyGroups en projects.js).
// La clave es el nombre exacto que se escribe allí. Si una tecnología no está aquí, se muestra sin logo
// y su hueco queda reservado para que los nombres sigan alineados.
// SVG y licencia en src/assets/tech/. Tamaño, color en reposo y transición: AJUSTES de .case en pages/project.css.
import angular from "../assets/tech/angular.svg";
import apacheecharts from "../assets/tech/apacheecharts.svg";
import express from "../assets/tech/express.svg";
import ionic from "../assets/tech/ionic.svg";
import leaflet from "../assets/tech/leaflet.svg";
import neon from "../assets/tech/neon.svg";
import nodedotjs from "../assets/tech/nodedotjs.svg";
import postgresql from "../assets/tech/postgresql.svg";
import reactivex from "../assets/tech/reactivex.svg";
import sequelize from "../assets/tech/sequelize.svg";
import typescript from "../assets/tech/typescript.svg";

// icon: SVG de un solo trazo; se pinta con máscara, así toma el color del texto.
// hover: color de marca al pasar el ratón (solo con puntero fino). null = se queda del color del texto,
//        útil para marcas negras (Express) que desaparecerían en el tema oscuro.
export const technologies = {
  Angular: { icon: angular, hover: "#DD0031" }, // Rojo clásico; Simple Icons usa ahora negro.
  Ionic: { icon: ionic, hover: "#3880FF" },
  TypeScript: { icon: typescript, hover: "#3178C6" },
  RxJS: { icon: reactivex, hover: "#B7178C" },
  "Node.js": { icon: nodedotjs, hover: "#5FA04E" },
  Express: { icon: express, hover: null },
  Sequelize: { icon: sequelize, hover: "#52B0E7" },
  PostgreSQL: { icon: postgresql, hover: "#4169E1" },
  Neon: { icon: neon, hover: "#34D59A" },
  ECharts: { icon: apacheecharts, hover: "#AA344D" },
  Leaflet: { icon: leaflet, hover: "#199900" },
  // WebGL2, GLSL y MySQL no llevan logo: los oficiales llevan letras y no se leen a 16 px.
};
