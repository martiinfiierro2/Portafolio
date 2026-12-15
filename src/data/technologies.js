// Logos de las tecnologías que aparecen en la cabecera de cada ficha (technologyGroups en projects.js).
// La clave es el nombre exacto que se escribe allí. Si una tecnología no está aquí, se muestra sin logo
// y su hueco queda reservado para que los nombres sigan alineados.
// SVG y licencia en src/assets/tech/. Tamaño y color de los logos sin marca: AJUSTES de .case en pages/project.css.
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

// icon: SVG de un solo color; se pinta con máscara para poder elegir su color.
// color: color de marca, fijo en los dos temas. null = color del texto (--case-stack-icon-color),
//        útil para marcas negras (Express) que desaparecerían en el tema oscuro.
export const technologies = {
  Angular: { icon: angular, color: "#DD0031" }, // Rojo clásico; Simple Icons usa ahora negro.
  Ionic: { icon: ionic, color: "#3880FF" },
  TypeScript: { icon: typescript, color: "#3178C6" },
  RxJS: { icon: reactivex, color: "#B7178C" },
  "Node.js": { icon: nodedotjs, color: "#5FA04E" },
  Express: { icon: express, color: null },
  Sequelize: { icon: sequelize, color: "#52B0E7" },
  PostgreSQL: { icon: postgresql, color: "#4169E1" },
  Neon: { icon: neon, color: "#34D59A" },
  ECharts: { icon: apacheecharts, color: "#AA344D" },
  Leaflet: { icon: leaflet, color: "#199900" },
  // WebGL2, GLSL y MySQL no llevan logo: los oficiales llevan letras y no se leen a 16 px.
};
