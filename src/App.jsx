import { useState, useEffect } from "react";
import NewTaskForm from "./components/NewTaskForm";
import TaskList from "./components/TaskList";
import Footer from "./components/Footer";
import TasksFilter from "./components/TasksFilter";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    fetch("https://jsonplaceholder.typicode.com/todos")
      .then((response) => response.json())
      .then((data) => {
        const newTasks = data.map((task) => {
          return {
            id: task.id,
            title: task.title,
            completed: task.completed,
            created: new Date(),
          };
        });

        setTasks(newTasks);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);
  const [filter, setFilter] = useState("all");
  let filteredTasks;
  if (filter === "all") {
    filteredTasks = tasks;
  } else if (filter === "active") {
    filteredTasks = tasks.filter((task) => !task.completed);
  } else if (filter === "completed") {
    filteredTasks = tasks.filter((task) => task.completed);
  }
  const activeTasksCount = tasks.filter((task) => !task.completed).length;

  function handleAddTask(newTask) {
    const task = {
      id: Date.now(),
      completed: false,
      title: newTask,
      created: new Date(),
    };
    setTasks((prevTasks) => [task, ...prevTasks]);
  }

  function handleToggleTask(id) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  }

  function clearCompletedTasks() {
    setTasks((prevTasks) => prevTasks.filter((task) => !task.completed));
  }
  function handleDeleteTask(id) {
    const updatedTasks = tasks.filter((task) => task.id !== id);
    setTasks(updatedTasks);
  }

  function handleEditTask(id) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id ? { ...task, completed: true } : task,
      ),
    );
  }

  function handleSaveTask(id, newTitle) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === id
          ? {
              ...task,
              title: newTitle.trim() || task.title,
            }
          : task,
      ),
    );
  }

  return (
    <section className="todoapp">
      <header className="header">
        <h1>todos</h1>
        <NewTaskForm handleAddTask={handleAddTask} />
      </header>

      <section className="main">
        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p>{error}</p>
        ) : (
          <TaskList
            tasks={filteredTasks}
            handleToggleTask={handleToggleTask}
            handleDeleteTask={handleDeleteTask}
            handleEditTask={handleEditTask}
            handleSaveTask={handleSaveTask}
          />
        )}
        <Footer title={`${activeTasksCount} items left`}>
          <TasksFilter>
            <li>
              <button onClick={() => setFilter("all")}>All</button>
            </li>
            <li>
              <button onClick={() => setFilter("active")}>Active</button>
            </li>
            <li>
              <button onClick={() => setFilter("completed")}>Completed</button>
            </li>
          </TasksFilter>
          <button className="clear-completed" onClick={clearCompletedTasks}>
            Clear completed
          </button>
        </Footer>
      </section>
    </section>
  );
}

export default App;
