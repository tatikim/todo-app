import Task from "./Task";

export default function TaskList(props) {
  const tasks = props.tasks;
  return (
    <ul className="todo-list">
      {tasks.map((task) => {
        return (
          <Task
            key={task.id}
            id={task.id}
            title={task.title}
            created={task.created}
            completed={task.completed}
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

