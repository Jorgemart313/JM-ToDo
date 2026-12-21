import Task from "./Tareas";


const ListaTareas = ({ tareas, onToggle }) => {
  return (
    <ul className="lista-tarea">
      {tareas.map((tarea) => (
        <Task key={tarea.id} tarea={tarea} onToggle={onToggle} />
      ))}
    </ul>
  );
};

export default ListaTareas;