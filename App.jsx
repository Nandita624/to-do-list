
import { useState } from "react";
import "./App.css";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Complete MERN Stack Project",
      category: "College",
      date: "2026-12-14",
      priority: "High",
      completed: false,
    },
    {
      id: 2,
      title: "Prepare for Technical Interview",
      category: "Personal",
      date: "2026-12-15",
      priority: "Medium",
      completed: false,
    },
    {
      id: 3,
      title: "Learn React Hooks",
      category: "Learning",
      date: "2026-12-14",
      priority: "Low",
      completed: true,
    },
    {
      id: 4,
      title: "Submit Project Documentation",
      category: "College",
      date: "2026-12-16",
      priority: "High",
      completed: false,
    },
  ]);

  const [newTask, setNewTask] = useState({
    title: "",
    category: "Personal",
    date: "",
    priority: "Medium",
  });

  const completed = tasks.filter((task) => task.completed).length;
  const pending = tasks.length - completed;
  const progress = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    if (activePage === "Completed") {
      return matchesSearch && task.completed;
    }

    if (activePage === "Upcoming") {
      return matchesSearch && !task.completed;
    }

    return matchesSearch;
  });

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const addTask = (e) => {
    e.preventDefault();

    if (!newTask.title.trim() || !newTask.date) return;

    setTasks([
      ...tasks,
      {
        ...newTask,
        id: Date.now(),
        completed: false,
      },
    ]);

    setNewTask({
      title: "",
      category: "Personal",
      date: "",
      priority: "Medium",
    });

    setShowForm(false);
  };

  const navigation = [
    { name: "Dashboard", icon: "⌂" },
    { name: "My Tasks", icon: "▤" },
    { name: "Upcoming", icon: "◷" },
    { name: "Completed", icon: "✓" },
  ];

  return (
    <div className="app-container">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">✓</div>
          <h2>TaskFlow<span>.</span></h2>
        </div>

        <p className="menu-label">MENU</p>

        <nav>
          {navigation.map((item) => (
            <button
              key={item.name}
              className={`nav-item ${
                activePage === item.name ? "active" : ""
              }`}
              onClick={() => setActivePage(item.name)}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.name}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <div className="help-icon">✦</div>
            <h3>Stay Productive!</h3>
            <p>Small steps every day lead to big results.</p>
          </div>

          <div className="profile">
            <div className="avatar">N</div>
            <div>
              <h4>My Profile</h4>
              <p>Free Account</p>
            </div>
            <span className="profile-dots">•••</span>
          </div>
        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        {/* TOP BAR */}
        <header className="topbar">
          <div>
            <p className="breadcrumb">Workspace / {activePage}</p>
            <h1>{activePage === "Dashboard" ? "Dashboard" : activePage}</h1>
          </div>

          <div className="topbar-right">
            <div className="search-box">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search tasks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button className="notification">♧</button>
            <div className="top-avatar">N</div>
          </div>
        </header>

        {/* WELCOME */}
        <section className="welcome-section">
          <div>
            <h2>Welcome back! <span>✦</span></h2>
            <p>Stay focused, organize your work and achieve your goals.</p>
          </div>

          <button
            className="add-task-btn"
            onClick={() => setShowForm(true)}
          >
            + Add New Task
          </button>
        </section>

        {/* STATISTICS */}
        <section className="stats-grid">

          <div className="stat-card">
            <div className="stat-top">
              <span>Total Tasks</span>
              <span className="stat-icon purple">▤</span>
            </div>
            <h2>{tasks.length}</h2>
            <p>All your tasks</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Completed</span>
              <span className="stat-icon green">✓</span>
            </div>
            <h2>{completed}</h2>
            <p>Tasks finished</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Pending</span>
              <span className="stat-icon orange">◷</span>
            </div>
            <h2>{pending}</h2>
            <p>Tasks remaining</p>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <span>Progress</span>
              <span className="stat-icon blue">↗</span>
            </div>
            <h2>{progress}%</h2>
            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

        </section>

        {/* TASK SECTION */}
        <section className="task-section">

          <div className="section-heading">
            <div>
              <h2>
                {activePage === "Dashboard"
                  ? "Today's Overview"
                  : activePage}
              </h2>
              <p>Manage and track your daily activities.</p>
            </div>

            <span className="task-count">
              {filteredTasks.length} Tasks
            </span>
          </div>

          <div className="task-list">

            {filteredTasks.map((task) => (
              <div className="task-card" key={task.id}>

                <button
                  className={`task-check ${
                    task.completed ? "checked" : ""
                  }`}
                  onClick={() => toggleTask(task.id)}
                >
                  {task.completed ? "✓" : ""}
                </button>

                <div className="task-details">
                  <h3 className={task.completed ? "task-done" : ""}>
                    {task.title}
                  </h3>

                  <p>
                    <span>▦</span> {task.category}
                    <span className="date-separator">•</span>
                    {task.date}
                  </p>
                </div>

                <span className={`priority ${task.priority.toLowerCase()}`}>
                  {task.priority}
                </span>

                <button
                  className="delete-btn"
                  onClick={() => deleteTask(task.id)}
                  title="Delete task"
                >
                  ×
                </button>

              </div>
            ))}

            {filteredTasks.length === 0 && (
              <div className="empty-state">
                <span>✦</span>
                <h3>No tasks found</h3>
                <p>Add a task or try another search.</p>
              </div>
            )}

          </div>

          <button
            className="add-another"
            onClick={() => setShowForm(true)}
          >
            + Add another task
          </button>

        </section>

        {/* BOTTOM SECTION */}
        <section className="bottom-grid">

          <div className="bottom-card">
            <h3>Productivity Overview</h3>
            <p>Your task completion progress</p>

            <div className="productivity-content">
              <div
  className="circle-progress"
  style={{ "--progress": `${progress}%` }}
>  
                <span>{progress}%</span>
              </div>

              <div>
                <h2>{completed} / {tasks.length}</h2>
                <p>Tasks completed</p>
                <span className="success-text">Keep it going!</span>
              </div>
            </div>
          </div>

          <div className="bottom-card reminder-card">
            <div className="reminder-icon">◷</div>
            <h3>Stay on track!</h3>
            <p>Don't forget to complete your pending tasks before their deadlines.</p>
            <button onClick={() => setActivePage("Upcoming")}>
              View Upcoming Tasks →
            </button>
          </div>

        </section>

        <footer>
          © 2026 TaskFlow. Stay organized, stay productive.
        </footer>

      </main>

      {/* ADD TASK MODAL */}
      {showForm && (
        <div className="modal-overlay">
          <form className="task-form" onSubmit={addTask}>

            <div className="form-heading">
              <h2>Create New Task</h2>
              <button
                type="button"
                onClick={() => setShowForm(false)}
              >
                ×
              </button>
            </div>

            <label>Task Name</label>
            <input
              type="text"
              placeholder="Enter your task..."
              value={newTask.title}
              onChange={(e) =>
                setNewTask({ ...newTask, title: e.target.value })
              }
              required
            />

            <label>Category</label>
            <select
              value={newTask.category}
              onChange={(e) =>
                setNewTask({ ...newTask, category: e.target.value })
              }
            >
              <option>Personal</option>
              <option>College</option>
              <option>Learning</option>
              <option>Work</option>
            </select>

            <label>Due Date</label>
            <input
              type="date"
              value={newTask.date}
              onChange={(e) =>
                setNewTask({ ...newTask, date: e.target.value })
              }
              required
            />

            <label>Priority</label>
            <select
              value={newTask.priority}
              onChange={(e) =>
                setNewTask({ ...newTask, priority: e.target.value })
              }
            >
              <option>High</option>
              <option>Medium</option>
              <option>Low</option>
            </select>

            <button className="submit-task" type="submit">
              Create Task
            </button>

          </form>
        </div>
      )}

    </div>
  );
}

export default App;
