import React, { useState } from "react";
import '../Task.css';

const Task = ({ id, texto, completada, borrarTarea }) => {
    const [completadaLocal, setCompletada] = useState(completada);

    return (
        <div className={completadaLocal ? 'containerTarea containerTareaCompletada' : 'containerTarea'}>
            <h2 className={completadaLocal ? "completada" : "noCompletada"}>{texto}</h2>
            <button onClick={() => setCompletada(prev => !prev)}>Completar</button>
            <button onClick={() => borrarTarea(id)}>Eliminar</button>
        </div>
    );
};

export { Task };