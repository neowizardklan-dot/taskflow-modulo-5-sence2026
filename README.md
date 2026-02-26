# 📝 TaskFlow: Gestor de Tareas Inteligente Modulo 5-GUILLERMO SAN MARTIN

![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-yellow?style=for-the-badge&logo=javascript)
![HTML5](https://img.shields.io/badge/HTML5-Structure-orange?style=for-the-badge&logo=html5)
![CSS3](https://img.shields.io/badge/CSS3-Styling-blue?style=for-the-badge&logo=css3)
![Status](https://img.shields.io/badge/Status-Completado-success?style=for-the-badge)

**TaskFlow** es una aplicación web dinámica de gestión de tareas (_To-Do List_) desarrollada como proyecto final para el módulo de **Programación Avanzada en JavaScript**.

Este proyecto demuestra la implementación práctica de paradigmas modernos de desarrollo web, incluyendo POO, asincronía y consumo de APIs externas.

---

# ANOTACION PROFE MAXI: me guie por lo que hicimos en clases, con los livecoding y fue mas sencillo entender. se agradece

## 🚀 Características Principales

- ✅ **Gestión CRUD:** Crear, leer, completar y eliminar tareas.
- 💾 **Persistencia de Datos:** Las tareas se guardan automáticamente en el `localStorage` del navegador.
- 🌐 **Integración API:** Capacidad para importar tareas desde servidores externos (`JSONPlaceholder`).
- ⚡ **Interfaz Reactiva:** Manipulación del DOM en tiempo real sin recargas de página.
- 🎨 **UX Dinámica:** Notificaciones visuales y retroalimentación de estados.

---

## 🛠️ Tecnologías y Conceptos Aplicados

### 1. Programación Orientada a Objetos (POO)

El núcleo de la lógica está encapsulado en clases para mantener el código modular y escalable:

- `Class Tarea`: Modelo de datos (ID, descripción, estado, fecha).
- `Class GestorTareas`: Controlador que administra la colección de objetos y la lógica de negocio.

### 2. JavaScript Moderno (ES6+)

Se han utilizado los estándares más recientes del lenguaje:

- **Arrow Functions** para contextos léxicos (`this`).
- **Template Literals** para inyección HTML limpia.
- **Destructuring & Spread Operator** para manipulación eficiente de arrays y objetos.
- Variables `const` y `let`.

### 3. Asincronía Avanzada

Control del flujo temporal de la aplicación:

- `async/await` y `fetch()` para peticiones HTTP no bloqueantes.
- `setTimeout` para simulación de latencia de red y UX.
- `setInterval` para procesos en segundo plano (monitoreo en consola).

---

## 📂 Estructura del Proyecto

```bash
TaskFlow/
├── index.html      # Estructura semántica y contenedores
├── style.css       # Estilos visuales, layout y estados
├── script.js       # Lógica completa (Clases, DOM, Eventos, API)
└── README.md       # Documentación del proyecto
```
