export default function TodoItem({
  id,
  title,
  completed,
  ontoggleTodo,
  deleteTodo,
}) {
  return (
    <li>
      <label>
        <input
          type="checkbox"
          checked={completed}
          onChange={(e) => ontoggleTodo(id, e.target.checked)}
        />
        {title}
      </label>
      <button onClick={() => deleteTodo(id)} className="btn btn-danger">
        {" "}
        Delete
      </button>
    </li>
  );
}
