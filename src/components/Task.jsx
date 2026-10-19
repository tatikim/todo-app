import { useState, useEffect } from "react";

export default function Task({
  description,
  created,
  status,
  onToggle,
  onDelete,
  onEdit,
  onSave,
  id,
}) {
  const [editValue, setEditValue] = useState(description);
  useEffect(() => {
    setEditValue(description);
  }, [description]);
  function handleKeyDown(e) {
    if (e.key === "Enter") {
      onSave(id, editValue);
    }

    if (e.key === "Escape") {
      setEditValue(description);
      onSave(id, description);
    }
  }
  return (
    <li className={status}>
      <div className="view">
        <input
          defaultChecked={status === "completed"}
          className="toggle"
          type="checkbox"
          onChange={() => onToggle(id)}
        />

        <label>
          <span className={"description"}>{description}</span>
          <span className={"created"}> {created.toLocaleString()}</span>
        </label>

        <button
          className="icon icon-edit"
          type="button"
          onClick={() => onEdit(id)}
        ></button>
        <button
          className="icon icon-destroy"
          type="button"
          onClick={() => onDelete(id)}
        ></button>
      </div>
      {status === "editing" && (
        <input
          type="text"
          className="edit"
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
        />
      )}
    </li>
  );
}
