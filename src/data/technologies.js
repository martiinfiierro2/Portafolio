// Logos de las tecnologías. Los usan la cabecera de cada ficha (technologyGroups en projects.js)
// y la tarjeta de Sobre mí (stack en about.js). La clave es el nombre exacto que se escribe allí.
// Si una tecnología no está aquí, se muestra sin logo y su hueco queda reservado para que los nombres sigan alineados.
// SVG y licencia en src/assets/tech/. Color de los logos sin marca: AJUSTES de .case en pages/project.css
// y de .stack-card en components/stack-card.css.
import angular from "../assets/tech/angular.svg";
import apacheecharts from "../assets/tech/apacheecharts.svg";
import claude from "../assets/tech/claude.svg";
import css from "../assets/tech/css.svg";
import express from "../assets/tech/express.svg";
import glsl from "../assets/tech/glsl.svg";
import html5 from "../assets/tech/html5.svg";
import ionic from "../assets/tech/ionic.svg";
import javascript from "../assets/tech/javascript.svg";
import leaflet from "../assets/tech/leaflet.svg";
import mongodb from "../assets/tech/mongodb.svg";
import mysql from "../assets/tech/mysql.svg";
import neon from "../assets/tech/neon.svg";
import nodedotjs from "../assets/tech/nodedotjs.svg";
import openai from "../assets/tech/openai.svg";
import openjdk from "../assets/tech/openjdk.svg";
import php from "../assets/tech/php.svg";
import postgresql from "../assets/tech/postgresql.svg";
import react from "../assets/tech/react.svg";
import reactivex from "../assets/tech/reactivex.svg";
import sequelize from "../assets/tech/sequelize.svg";
import sql from "../assets/tech/sql.svg";
import typescript from "../assets/tech/typescript.svg";
import webgl from "../assets/tech/webgl.svg";

// icon: SVG de un solo color; se pinta con máscara para poder elegir su color.
// color: color de marca, fijo en los dos temas. null = color del texto de quien lo muestra,
//        útil para marcas negras (Express, Java, Codex) que desaparecerían en el tema oscuro.
export const technologies = {
  React: { icon: react, color: "#149ECA" }, // Cian de react.dev; el de Simple Icons (#61DAFB) casi no se ve en claro.
  Angular: { icon: angular, color: "#DD0031" }, // Rojo clásico; Simple Icons usa ahora negro.
  Ionic: { icon: ionic, color: "#3880FF" },
  JavaScript: { icon: javascript, color: "#E9CB1E" }, // Amarillo de JavaScript un punto más oscuro para que se lea en claro.
  TypeScript: { icon: typescript, color: "#3178C6" },
  HTML: { icon: html5, color: "#E34F26" },
  CSS: { icon: css, color: "#663399" },
  RxJS: { icon: reactivex, color: "#B7178C" },
  Java: { icon: openjdk, color: null }, // Logo de OpenJDK: Simple Icons no incluye el de Java.
  "Node.js": { icon: nodedotjs, color: "#5FA04E" },
  Express: { icon: express, color: null },
  PHP: { icon: php, color: "#777BB4" },
  Sequelize: { icon: sequelize, color: "#52B0E7" },
  PostgreSQL: { icon: postgresql, color: "#4169E1" },
  Neon: { icon: neon, color: "#34D59A" },
  MySQL: { icon: mysql, color: "#4479A1" },
  MongoDB: { icon: mongodb, color: "#47A248" },
  ECharts: { icon: apacheecharts, color: "#AA344D" },
  Leaflet: { icon: leaflet, color: "#199900" },
  Codex: { icon: openai, color: null }, // Codex es de OpenAI y no tiene logo propio.
  Claude: { icon: claude, color: "#D97757" },
  // WebGL2, GLSL, MySQL y SQL: sus logos oficiales llevan letras o no existen, así que usan un pictograma
  // de Lucide (cubo, mezcla de colores, base de datos, tabla). SQL no es una marca y va sin color.
  SQL: { icon: sql, color: null },
  WebGL2: { icon: webgl, color: "#D0342C" }, // Rojo de WebGL (#990000) aclarado: el original casi no se ve en oscuro.
  GLSL: { icon: glsl, color: "#5586A4" }, // Color de OpenGL, del que forma parte GLSL.
};
