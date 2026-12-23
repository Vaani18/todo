import { useEffect, useMemo, useState } from 'react';

const starterTasks = [
  { id: 1, title: 'Explore the React project', completed: true },
  { id: 2, title: 'Add my first task', completed: false },
];

export default function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem('my-todo-tasks');
      return saved ? JSON.parse(saved) : starterTasks;
    } catch {
      return starterTasks;
    }
  });
  const [newTask, setNewTask] = useState('');
  const [filter, setFilter] = useState('all');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  useEffect(() => {
    localStorage.setItem('my-todo-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const visibleTasks = useMemo(() => tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  }), [tasks, filter]);

  const remaining = tasks.filter((task) => !task.completed).length;

  function addTask(event) {
    event.preventDefault();
    const title = newTask.trim();
    if (!title) return;
    setTasks((current) => [...current, { id: Date.now(), title, completed: false }]);
    setNewTask('');
  }

  function toggleTask(id) {
    setTasks((current) => current.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  }

  function deleteTask(id) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  function startEditing(task) {
    setEditingId(task.id);
    setEditingText(task.title);
  }

  function saveEdit(id) {
    const title = editingText.trim();
    if (title) {
      setTasks((current) => current.map((task) => task.id === id ? { ...task, title } : task));
    }
    setEditingId(null);
    setEditingText('');
  }

  function clearCompleted() {
    setTasks((current) => current.filter((task) => !task.completed));
  }

  return (
    <main className="page-shell">
      <section className="todo-card">
        <header className="header">
          <p className="eyebrow">A LITTLE MORE ORGANIZED</p>
          <h1>My To-Do List<span>.</span></h1>
          <p className="subtitle">Keep track of the things you want to get done.</p>
        </header>

        <form className="add-form" onSubmit={addTask}>
          <input
            value={newTask}
            onChange={(event) => setNewTask(event.target.value)}
            placeholder="What do you need to do?"
            aria-label="New task"
            maxLength={120}
          />
          <button type="submit" className="add-button">Add task</button>
        </form>

        <div className="toolbar">
          <span className="task-count">{remaining} {remaining === 1 ? 'task' : 'tasks'} left</span>
          <nav className="filters" aria-label="Filter tasks">
            {['all', 'active', 'completed'].map((item) => (
              <button
                key={item}
                type="button"
                className={filter === item ? 'filter-button selected' : 'filter-button'}
                onClick={() => setFilter(item)}
              >
                {item[0].toUpperCase() + item.slice(1)}
              </button>
            ))}
          </nav>
        </div>

        <ul className="task-list">
          {visibleTasks.map((task) => (
            <li className={task.completed ? 'task completed' : 'task'} key={task.id}>
              <input
                className="task-checkbox"
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleTask(task.id)}
                aria-label={`Mark ${task.title} as ${task.completed ? 'active' : 'completed'}`}
              />
              {editingId === task.id ? (
                <form className="edit-form" onSubmit={(event) => { event.preventDefault(); saveEdit(task.id); }}>
                  <input
                    autoFocus
                    value={editingText}
                    onChange={(event) => setEditingText(event.target.value)}
                    aria-label="Edit task"
                    maxLength={120}
                  />
                  <button type="submit" className="text-button save-button">Save</button>
                  <button type="button" className="text-button" onClick={() => setEditingId(null)}>Cancel</button>
                </form>
              ) : (
                <>
                  <span className="task-title">{task.title}</span>
                  <div className="task-actions">
                    <button type="button" className="text-button" onClick={() => startEditing(task)}>Edit</button>
                    <button type="button" className="text-button delete-button" onClick={() => deleteTask(task.id)}>Delete</button>
                  </div>
                </>
              )}
            </li>
          ))}
          {visibleTasks.length === 0 && (
            <li className="empty-state">
              {filter === 'all' ? 'Your list is empty. Add a task to get started!' : `No ${filter} tasks.`}
            </li>
          )}
        </ul>

        <footer className="footer">
          <span>Saved automatically in this browser</span>
          <button type="button" className="text-button clear-button" onClick={clearCompleted} disabled={!tasks.some((task) => task.completed)}>
            Clear completed
          </button>
        </footer>
      </section>
      <p className="page-note">Simple tasks. Clear mind.</p>
    </main>
  );
}
