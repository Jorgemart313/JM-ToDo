const Task = ({ tarea, onToggle }) => {
  return (
    <li className="Tarea">
      <input
        type="checkbox"
        id={`tarea-${tarea.id}`}
        checked={tarea.hecha}
        onChange={() => onToggle(tarea.id)}
      ></input>
      <label htmlFor={`tarea-${tarea.id}`}>{tarea.texto}</label>
    </li>
  );
};
export default Task;
