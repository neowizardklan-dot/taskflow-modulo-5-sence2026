/**
 * PROYECTO: TaskFlow moduilo 5- Guillermo san martin
 * ==========================================
 * Este script maneja la lógica de la aplicación de gestión de tareas.
 * Cumple con los siguientes requisitos del módulo:
 * 1. Programación Orientada a Objetos (Clases Tarea y Gestor).
 * 2. Sintaxis moderna ES6+ (const, let, arrow functions, spread op).
 * 3. Manipulación del DOM y Eventos.
 * 4. Asincronía (setTimeout, setInterval, async/await).
 * 5. Persistencia de datos (LocalStorage y Fetch API).
 */

// ==========================================
// 1. DEFINICIÓN DE CLASES (POO)
// ==========================================

// Clase que representa una unidad de tarea individual
class Tarea {
  // Constructor: Método especial para inicializar el objeto
  constructor(id, descripcion, completada = false) {
    this.id = id; // Identificador único
    this.descripcion = descripcion; // Texto de la tarea
    this.completada = completada; // Estado (booleano)
    this.fechaCreacion = new Date().toLocaleString(); // Fecha legible
  }

  // Método para alternar el estado (completada/pendiente)
  // Uso de Arrow Function para mantener el contexto de 'this'
  toggleEstado = () => {
    this.completada = !this.completada;
  };
}

// Clase que administra la colección de tareas (Lógica de negocio)
class GestorTareas {
  constructor() {
    this.tareas = []; // Array que almacenará las instancias de Tarea
    this.cargarDesdeLocalStorage(); // Al iniciar, recuperamos datos guardados
  }

  // Método para crear y añadir una tarea
  agregarTarea(descripcion) {
    const nuevaTarea = new Tarea(Date.now(), descripcion);
    // Uso del Spread Operator (...) para añadir al array de forma inmutable
    this.tareas = [...this.tareas, nuevaTarea];
    this.guardarEnLocalStorage();
  }

  // Método específico para añadir tareas traídas de la API externa
  // (Necesitamos evitar conflictos de IDs, por eso se suman al Date.now si es necesario)
  agregarTareaExterna(id, descripcion, completada) {
    const nuevaTarea = new Tarea(id, descripcion, completada);
    this.tareas.push(nuevaTarea);
    this.guardarEnLocalStorage();
  }

  // Método para eliminar una tarea por su ID
  eliminarTarea(id) {
    // Filter crea un nuevo array excluyendo la tarea que coincide con el ID
    this.tareas = this.tareas.filter((tarea) => tarea.id !== id);
    this.guardarEnLocalStorage();
  }

  // Método para cambiar el estado buscando la tarea por ID
  cambiarEstadoTarea(id) {
    // Find busca el primer elemento que coincida
    const tarea = this.tareas.find((t) => t.id === id);
    if (tarea) {
      tarea.toggleEstado(); // Llamamos al método de la clase Tarea
      this.guardarEnLocalStorage(); // Guardamos el cambio
    }
  }

  // ==========================================
  // 5. PERSISTENCIA DE DATOS (LocalStorage)
  // ==========================================

  guardarEnLocalStorage() {
    // JSON.stringify convierte el array de objetos a texto plano para guardar
    localStorage.setItem('taskflow_tareas', JSON.stringify(this.tareas));
  }

  cargarDesdeLocalStorage() {
    // Recuperamos texto y lo convertimos a objetos con JSON.parse
    // Si no hay nada, iniciamos con un array vacío []
    const datos = JSON.parse(localStorage.getItem('taskflow_tareas')) || [];

    // Reconstruimos las instancias de la clase Tarea para recuperar sus métodos
    this.tareas = datos.map((d) => {
      const t = new Tarea(d.id, d.descripcion, d.completada);
      t.fechaCreacion = d.fechaCreacion;
      return t;
    });
  }
}

// ==========================================
// INICIALIZACIÓN
// ==========================================

// Instanciamos el gestor principal
const gestor = new GestorTareas();

// Referencias a elementos del DOM (HTML)
const formulario = document.getElementById('formulario');
const inputTarea = document.getElementById('tarea-input');
const listaTareas = document.getElementById('lista-tareas');
const notificacion = document.getElementById('notificacion');
const btnApi = document.getElementById('btn-api');

// ==========================================
// 3. MANIPULACIÓN DEL DOM (Renderizado)
// ==========================================

const renderizarTareas = () => {
  listaTareas.innerHTML = ''; // Limpiamos la lista visual actual

  gestor.tareas.forEach((tarea) => {
    // Creamos el elemento <li>
    const li = document.createElement('li');
    // Asignamos clase CSS condicionalmente
    li.className = tarea.completada ? 'completada' : '';

    // Inyectamos HTML dentro del <li> usando Template Literals (ES6)
    li.innerHTML = `
            <span>${tarea.descripcion}</span>
            <div class="acciones">
                <!-- Usamos data-id para guardar el ID en el botón HTML -->
                <button class="btn-estado" data-id="${tarea.id}">
                    ${tarea.completada ? 'Reabrir' : 'Completar'}
                </button>
                <button class="btn-eliminar" data-id="${tarea.id}">Eliminar</button>
            </div>
        `;

    // Evento Mouseover (Requisito: Eventos adicionales)
    li.addEventListener('mouseover', () => {
      li.style.backgroundColor = '#f1f3f5'; // Cambio visual al pasar el mouse
    });
    li.addEventListener('mouseout', () => {
      li.style.backgroundColor = 'white'; // Restaurar color
    });

    listaTareas.appendChild(li); // Añadimos el <li> a la lista <ul>
  });
};

// ==========================================
// 4. FUNCIONES ASÍNCRONAS (Helpers)
// ==========================================

// Muestra un mensaje temporal en pantalla
function mostrarNotificacion(mensaje) {
  notificacion.textContent = mensaje;
  notificacion.classList.remove('oculto');

  // setTimeout: Ejecuta una función después de 2000ms (2 segundos)
  setTimeout(() => {
    notificacion.classList.add('oculto');
  }, 2000);
}

// setInterval: Ejecuta código repetidamente cada cierto tiempo
// Simula un "log" de sistema en la consola
let contador = 5;
const intervalo = setInterval(() => {
  console.log(`[Sistema] Verificando conexión... ${contador}`);
  contador--;
  if (contador === 0) {
    console.log('[Sistema] Conexión estable. TaskFlow listo.');
    clearInterval(intervalo); // Detiene el intervalo
  }
}, 1000);

// ==========================================
// MANEJO DE EVENTOS
// ==========================================

// Evento Submit del formulario (Agregar tarea)
formulario.addEventListener('submit', (e) => {
  e.preventDefault(); // Evita que la página se recargue
  const descripcion = inputTarea.value.trim(); // Limpia espacios vacíos

  if (descripcion) {
    // Simulamos un proceso asíncrono (retardo de red)
    mostrarNotificacion('Procesando solicitud...');

    setTimeout(() => {
      gestor.agregarTarea(descripcion);
      renderizarTareas(); // Actualizamos la vista
      inputTarea.value = ''; // Limpiamos el input
      mostrarNotificacion('¡Tarea agregada exitosamente!');
    }, 1000);
  }
});

// Event Click en la lista (Delegación de eventos para botones dinámicos)
listaTareas.addEventListener('click', (e) => {
  // Obtenemos el ID guardado en el atributo data-id
  const id = parseInt(e.target.dataset.id);

  // Detectamos qué botón se pulsó analizando sus clases
  if (e.target.classList.contains('btn-eliminar')) {
    gestor.eliminarTarea(id);
    renderizarTareas();
    mostrarNotificacion('Tarea eliminada.');
  }

  if (e.target.classList.contains('btn-estado')) {
    gestor.cambiarEstadoTarea(id);
    renderizarTareas();
  }
});

// Evento Keyup (Requisito: Eventos de teclado)
inputTarea.addEventListener('keyup', (e) => {
  // Si el usuario presiona ESC, limpia el campo
  if (e.key === 'Escape') {
    inputTarea.value = '';
  }
});

// ==========================================
// 5. CONSUMO DE API (Fetch + Async/Await)
// ==========================================

btnApi.addEventListener('click', async () => {
  mostrarNotificacion('Conectando con servidor externo...');

  try {
    // await detiene la ejecución hasta que fetch responda
    const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=3');

    // Verificamos si la respuesta HTTP fue exitosa
    if (!response.ok) throw new Error('Error en la red');

    // Convertimos la respuesta a JSON
    const data = await response.json();

    // Recorremos los datos recibidos y los añadimos a nuestro gestor
    data.forEach((t) => {
      // Generamos un ID único mezclando el de la API con el tiempo actual
      gestor.agregarTareaExterna(t.id + Date.now(), `[API] ${t.title}`, t.completed);
    });

    renderizarTareas();
    mostrarNotificacion('¡Datos importados correctamente!');
    console.log('Datos raw de API:', data);
  } catch (error) {
    // Manejo de errores (ej. si se va internet)
    console.error('Error Fetch:', error);
    mostrarNotificacion('Error al cargar datos externos');
  }
});

// Renderizado inicial al abrir la página
document.addEventListener('DOMContentLoaded', renderizarTareas);
