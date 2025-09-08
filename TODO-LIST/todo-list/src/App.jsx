import { useState, useEffect } from 'react';
import './App.css';
import { Task } from './componentes/Task';
import { Form } from './componentes/Form';

function App() {
  const [tarea, setTarea] = useState('');
  const [tareas, setTareas] = useState(() => {
    const stored = localStorage.getItem('tareas');
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem('tareas', JSON.stringify(tareas));
  }, [tareas]);

  const handleChange = e => {
    setTarea(e.target.value);
  };

  const addTask = e => {
    e.preventDefault();
    if (tarea.trim() === '') {
      alert("Debes agregar una tarea");
      return;
    }

    const nuevaTarea = {
      id: Date.now(),
      texto: tarea,
      completada: false
    };

    setTareas(prev => [nuevaTarea, ...prev]);
    setTarea('');
  };

  const borrarTarea = id => {
    const tareasActualizadas = tareas.filter(t => t.id !== id);
    setTareas(tareasActualizadas);
  };

  return (
    <>
      <h2>GESTOR DE TAREAS</h2>
      <Form
        handleChange={handleChange}
        addTask={addTask}
        tarea={tarea}
      />
      <h3>Lista de Tareas</h3>
      <hr />
      {tareas.map(t => (
        <Task
          key={t.id}
          id={t.id}
          texto={t.texto}
          completada={t.completada}
          borrarTarea={borrarTarea}
        />
      ))}
      {tareas.length === 0 && <h2>No hay tareas pendientes</h2>}
    </>
  );
}

export default App;