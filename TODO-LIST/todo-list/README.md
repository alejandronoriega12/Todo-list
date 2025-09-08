

Este proyecto es una aplicación web desarrollada con React y Vite que permite gestionar tareas de forma dinámica, visual y persistente. A lo largo del desarrollo se siguió una estructura de commits semánticos que reflejan cada paso lógico en la evolución del código, desde la configuración inicial hasta los refinamientos finales.

El primer commit (`chore: configuración inicial con Vite, React y estructura base`) estableció el entorno de trabajo con Vite, React y una estructura de carpetas limpia. Se configuró el `.gitignore`, se creó el `README.md` y se preparó la base para los componentes.

En el segundo paso (`feat: estructura base de componentes (App, Form, Task)`), se definieron los componentes principales del sistema: `App.jsx` como contenedor lógico, `Form.jsx` para el formulario de entrada, y `Task.jsx` para representar cada tarea individual.

El tercer commit (`feat: lógica principal en App.jsx con estado y funciones básicas`) implementó el corazón de la aplicación. Se añadieron los estados `tarea` y `tareas`, junto con las funciones `addTask`, `handleChange` y `borrarTarea`. Se integró el mapeo de tareas y la renderización condicional para mostrar mensajes cuando no hay tareas pendientes.

Posteriormente, se desarrolló el componente `TodoForm` (`feat: componente TodoForm con input controlado y submit`), que encapsula el formulario de entrada con validación y manejo de eventos. Este componente recibe las props necesarias para interactuar con el estado global de la aplicación.

En el quinto paso (`feat: componente TodoList para renderizar lista de tareas`), se creó un componente que se encarga de recorrer el array de tareas y renderizar cada una mediante `TodoItem`, mejorando la separación de responsabilidades.

El sexto commit (`feat: componente TodoItem con botón de eliminar y completar`) añadió funcionalidad visual y lógica para marcar tareas como completadas y eliminarlas. Se corrigieron errores de desestructuración de props y se mejoró el manejo de estado local para reflejar el cambio visual de cada tarea.

Más adelante, se implementó el sistema de filtros y estadísticas (`feat: filtros por estado y estadísticas de tareas completadas`), permitiendo al usuario visualizar tareas activas, completadas o todas, además de mostrar un contador de progreso.

Finalmente, se aplicaron estilos y refinamientos visuales (`style: ajustes visuales y refinamiento de estilos en CSS`). Se mejoró la estética del formulario, la lista de tareas y los botones, utilizando clases condicionales y un diseño minimalista que respeta la funcionalidad.

La aplicación utiliza `localStorage` para guardar las tareas de forma automática. Al iniciar, se recuperan las tareas guardadas, y cada vez que el estado cambia, se actualiza el almacenamiento local. Esto garantiza que las tareas se mantengan entre sesiones sin necesidad de backend.


- React con Vite
- Hooks (`useState`, `useEffect`)
- CSS
- Git y GitHub para control de versiones


Durante el desarrollo se reforzaron buenas prácticas como el uso de commits semánticos, la separación de componentes, el manejo de estado local y global, y la persistencia en el navegador. 
