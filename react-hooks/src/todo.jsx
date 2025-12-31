import { useState } from "react";
import "./Apps.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [task, setTask] = useState("");

  const addTask = () => {
    if (task === "") return;

    setTasks([...tasks, { name: task, done: false }]);
    setTask("");
  };

  const toggleDone = (index) => {
    const newTasks = [...tasks];
    newTasks[index].done = !newTasks[index].done;
    setTasks(newTasks);
  };

  const deleteTask = (index) => {
    const newTasks = tasks.filter((_, i) => i !== index);
    setTasks(newTasks);
  };

  return (
    <div className="container">
      <h1>To Do App 📝</h1>

      <label htmlFor="task">Task</label>
      <br />
      <input
        type="text"
        id="task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      />
      <br /><br />

      <button onClick={addTask}>Add</button>

      <div className="list">
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>Task</th>
              <th>Done</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((t, index) => (
              <tr key={index}>
                <td
                  style={{
                    textDecoration: t.done ? "line-through" : "none",
                  }}
                >
                  {t.name}
                </td>
                <td>
                  <input
                    type="checkbox"
                    checked={t.done}
                    onChange={() => toggleDone(index)}
                  />
                </td>
                <td>
                  <button onClick={() => deleteTask(index)}>❌</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
