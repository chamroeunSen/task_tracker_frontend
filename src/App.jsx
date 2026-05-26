import { useEffect, useState } from 'react';
import {
  getTasks,
  createTask,
  toggleTask,
  deleteTask
} from './api';

import './styles.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');

  async function loadTasks() {
    const data = await getTasks();
    setTasks(data);
  }

  useEffect(() => {
    loadTasks();
  }, []);

  async function handleAddTask() {
    if (!title.trim()) return;

    await createTask(title);

    setTitle('');
    loadTasks();
  }

  async function handleToggle(task) {
    await toggleTask(task.id, !task.completed);
    loadTasks();
  }

  async function handleDelete(id) {
    await deleteTask(id);
    loadTasks();
  }

  return (
    <div className="container">

      <h1 className="title">Task Tracker</h1>

      <div className="inputRow">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter task..."
        />

        <button onClick={handleAddTask}>
          Add
        </button>
      </div>

      <div className="taskList">
        {tasks.map(task => (
          <div className="taskCard" key={task.id}>

            <div>
              <h3 className={task.completed ? 'completed' : ''}>
                {task.title}
              </h3>

              <p>
                {new Date(task.createdAt).toLocaleString('en-GB', options)}
              </p>
            </div>

            <div className="actions">

              <button
                className="doneBtn"
                onClick={() => handleToggle(task)}
              >
                {task.completed ? 'Undo' : 'Done'}
              </button>

              <button
                className="deleteBtn"
                onClick={() => handleDelete(task.id)}
              >
                Delete
              </button>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;


const options = {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
  hour12: true // Ensures 24-hour format
};