import { useState, useEffect } from "react";
import { formatDistanceToNow } from "date-fns";
export default function Task({
  title  = "New Task",
  created = new Date(),
  completed = false,
  onToggle,
  onDelete,
  onSave,
  id,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(title);

  useEffect(() => {
    setEditValue(title);
  }, [title]);

  function handleEdit() {
    setEditValue(title);
    setIsEditing(true);
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      onSave(id, editValue);
      setIsEditing(false);
    }

    if (e.key === "Escape") {
      setEditValue(title);
      setIsEditing(false);
    }
  }

  return (
    <li
      className={`${completed ? "completed" : "active"} ${
        isEditing ? "editing" : ""
      }`}
    >
      <div className="view">
        <input
          checked={completed}
          className="toggle"
          type="checkbox"
          onChange={() => onToggle(id)}
        />

        <label>
          <span className="description">{title}</span>

          <span className="created">
            {formatDistanceToNow(created, { addSuffix: true })}
          </span>
        </label>

        <button className="icon icon-edit" type="button" onClick={handleEdit} />

        <button
          className="icon icon-destroy"
          type="button"
          onClick={() => onDelete(id)}
        />
      </div>

      {isEditing && (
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
