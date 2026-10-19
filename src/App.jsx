import { useState } from "react";
import NewTaskForm from "./components/NewTaskForm";
import TaskList from "./components/TaskList";
import Footer from "./components/Footer";
import TasksFilter from "./components/TasksFilter";

function App() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      status: "completed",
      description: "Completed task",
      created: new Date(),
    },
    {
      id: 2,
      status: "active",
      description: "Active task",
      created: new Date(),
    },
    {
      id: 3,
      status: "active",
      description: "Active task",
      created: new Date(),
    },
  ]);
  function handleToggleTask(id) {
    const updatedTasks = tasks.map((task) => {
      if (task.id === id) {
        console.log(1);
        return {
          ...task,
          status: task.status === "completed" ? "active" : "completed",
          description:
            task.status === "completed" ? "Active task" : "Completed task",
        };
      }
      return task;
    });
    setTasks(updatedTasks);
  }

  function handleDeleteTask(id) {
    const updatedTasks = tasks.filter((task) => task.id !== id);
    setTasks(updatedTasks);
  }

  function handleEditTask(id) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, status: "editing" } : task,
      ),
    );
  }

  function handleSaveTask(id, newDescription) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? {
              ...task,
              description: newDescription.trim() || task.description,
              status: "active",
            }
          : task,
      ),
    );
  }

  return (
    <section className="todoapp">
      <header className="header">
        <h1>todos</h1>
        <NewTaskForm />
      </header>

      <section className="main">
        <TaskList
          tasks={tasks}
          handleToggleTask={handleToggleTask}
          handleDeleteTask={handleDeleteTask}
          handleEditTask={handleEditTask}
          handleSaveTask={handleSaveTask}
        />
        <Footer>
          <TasksFilter>
            <li>
              <button>All</button>
            </li>
            <li>
              <button>Active</button>
            </li>
            <li>
              <button>Completed</button>
            </li>
          </TasksFilter>
        </Footer>
      </section>
    </section>
  );
}

export default App;
