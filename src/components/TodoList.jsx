import { useState } from "react";

function TodoList() {
  const [newTask, setNewTask] = useState("");
  const [todoList, setTodoList] = useState([
    { id: 1, taskName: "Do Homework", isCompleted: false },
    { id: 2, taskName: "Go to Gym", isCompleted: false },
    { id: 3, taskName: "Buy Groceries", isCompleted: false },
  ]);
  function addTask() {
    const lastId = todoList[todoList.length - 1].id;
    setTodoList((prev) => [
      ...prev,
      { id: lastId + 1, taskName: newTask, isCompleted: false },
    ]);
    setNewTask("");
  }

  function deleteTask(id) {
    setTodoList((prev) => prev.filter((task) => task.id !== id));
  }

  function completeTask(id) {
    setTodoList((prev) =>
      prev.map((task) => {
        if (task.id === id) {
          return { ...task, isCompleted: true };
        } else {
          return task;
        }
      }),
    );
  }
  return (
    <div className="todo-app">
      <div className="todo-card">
        <h2> Todo List </h2>
        <div className="todo-input-row">
          <input
            type="text"
            placeholder="New task...."
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          />
          <button onClick={addTask} disabled={newTask === ""}>
            Add Task
          </button>
        </div>
        <ul className="todo-list">
          {todoList.map((task, key) => (
            <li
              key={key}
              className={`todo-item ${task.isCompleted ? "completed" : ""}`}
            >
              <div className="task-info">
                <span className="task-name"> {task.taskName} </span>
                <span className="task-status">
                  {" "}
                  Task Completed: {task.isCompleted ? "Yes" : "No"}
                </span>
              </div>
              <div className="task-actions">
                <button
                  className="complete-btn"
                  onClick={() => completeTask(task.id)}
                >
                  {" "}
                  Complete Task{" "}
                </button>
                <button
                  className="delete-btn"
                  onClick={() => deleteTask(task.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default TodoList;
