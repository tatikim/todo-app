import Task from "./Task";

export default function TaskList(props) {
  const tasks = props.tasks;
  return (
    <ul className="todo-list">
      {props.tasks.map((task) => {
        return (
          <Task
            key={task.id}
            id={task.id}
            description={task.description}
            created={task.created}
            status={task.status}
            onToggle={props.handleToggleTask}
            onDelete={props.handleDeleteTask}
            onEdit={props.handleEditTask}
            onSave={props.handleSaveTask}
          />
        );
      })}
    </ul>
  );
}
