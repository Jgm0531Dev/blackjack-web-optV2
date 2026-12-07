# 🃏 Blackjack Web

Juego de **Blackjack (21)** desarrollado con HTML, CSS y JavaScript puro. Incluye dos modos de juego, tres niveles de dificultad y un sistema de vidas, todo con una interfaz responsiva construida sobre Bootstrap.

## 🎮 Demo

Juega en línea: **https://__USUARIO__.github.io/blackjack-web-optV2/**

## ✨ Características

- **Dos modos de juego:**
  - **Infinito:** juega rondas sin límite y acumula puntos.
  - **Competitivo:** ambos jugadores comienzan con 3 vidas (❤️); gana quien deje al otro sin vidas.
- **Tres niveles de dificultad** que cambian la estrategia de la computadora:
  - **Fácil:** la computadora se detiene en 15 puntos.
  - **Medio:** se detiene en 17 puntos.
  - **Difícil:** busca superar al jugador con un mínimo de 17 puntos.
- **Sistema de vidas** representado con corazones.
- **Barajado aleatorio** del mazo con [Underscore.js](https://underscorejs.org/).
- **Interfaz responsiva** con Bootstrap 5.
- Cartas e imágenes locales, sin dependencias externas para el juego.

## 🕹️ Cómo jugar

1. Pulsa **Modo de Juego** y elige *Infinito* o *Competitivo*.
2. Selecciona una **dificultad** antes de empezar a pedir cartas.
3. Usa **Pedir carta** para acercarte a 21 sin pasarte y **Detener** para plantarte.
4. En el modo competitivo, pulsa **Siguiente Ronda** para continuar hasta que alguien pierda sus 3 vidas.
5. Gana quien se acerque más a 21 sin superarlo. Si ambos empatan, la ronda queda sin ganador.

## 🧰 Tecnologías

- HTML5
- CSS3
- JavaScript (ES6)
- [Bootstrap 5.3](https://getbootstrap.com/) (vía CDN)
- [Underscore.js](https://underscorejs.org/)

## 📁 Estructura del proyecto

```
blackjack-web-optV2/
├── index.html
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── img/
│   │   └── Corazon-Cutout.png
│   ├── cartas/          # Imágenes de las 52 cartas
│   └── js/
│       ├── juegos.js    # Lógica del juego
│       └── underscore-min.js
└── README.md
```

## 👤 Autor

**Jorge** — [@__USUARIO__](https://github.com/__USUARIO__)

Proyecto desarrollado para la materia de **Web 2**.
