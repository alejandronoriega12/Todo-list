import React from "react";

export function Form({ handleChange, addTask, tarea }) {
    return (
        <form onSubmit={addTask}>
            <input
                type="text"
                value={tarea}
                onChange={handleChange}
                placeholder="Escribe una tarea"
            />
            <button type="submit">Agregar</button>
        </form>
    );
}
