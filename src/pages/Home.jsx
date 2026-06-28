import { useState } from "react";
import "./Home.css";

const TASKS = [
  {
    id: 1,
    title: "Refactor auth middleware",
    project: "API Gateway",
    priority: "high",
    due: "Today",
    done: false,
    tag: "backend",
  },
  {
    id: 2,
    title: "Write unit tests for user service",
    project: "User Service",
    priority: "medium",
    due: "Tomorrow",
    done: false,
    tag: "testing",
  },
  {
    id: 3,
    title: "Update README documentation",
    project: "DevTask",
    priority: "low",
    due: "Jun 30",
    done: true,
    tag: "docs",
  },
  {
    id: 4,
    title: "Fix CORS issue on /api/v2",
    project: "API Gateway",
    priority: "high",
    due: "Today",
    done: false,
    tag: "backend",
  },
  {
    id: 5,
    title: "Design new dashboard layout",
    project: "Frontend",
    priority: "medium",
    due: "Jul 2",
    done: false,
    tag: "design",
  },
];

const TAG_COLORS = {
  backend: { bg: "rgba(79,70,229,0.15)", text: "#818CF8" },
  testing: { bg: "rgba(16,185,129,0.15)", text: "#34D399" },
  docs: { bg: "rgba(245,158,11,0.15)", text: "#FCD34D" },
  design: { bg: "rgba(244,63,94,0.15)", text: "#FB7185" },
  frontend: { bg: "rgba(14,165,233,0.15)", text: "#38BDF8" },
};

const PRIORITY_COLORS = {
  high: "#F43F5E",
  medium: "#F59E0B",
  low: "#10B981",
};

export default function Home({ onLogout }) {
  const [tasks, setTasks] = useState(TASKS);
  const [activeTab, setActiveTab] = useState("all");
  const [showAdd, setShowAdd] = useState(false);
  const [newTask, setNewTask] = useState("");

  const toggleDone = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks((prev) => [
      {
        id: Date.now(),
        title: newTask.trim(),
        project: "DevTask",
        priority: "medium",
        due: "Today",
        done: false,
        tag: "docs",
      },
      ...prev,
    ]);
    setNewTask("");
    setShowAdd(false);
  };

  const filtered = tasks.filter((t) => {
    if (activeTab === "done") return t.done;
    if (activeTab === "active") return !t.done;
    return true;
  });

  const doneCount = tasks.filter((t) => t.done).length;
  const totalCount = tasks.length;
  const progress = Math.round((doneCount / totalCount) * 100);

  return (
    <div className="page home-page">
      {/* Status Bar */}
      <div className="home-statusbar">
        <span>9:41</span>
        <div className="status-icons">
          <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
            <rect x="0.5" y="0.5" width="21" height="11" rx="3.5" stroke="white" strokeOpacity="0.35"/>
            <rect x="2" y="2" width="16" height="8" rx="2" fill="white"/>
          </svg>
        </div>
      </div>

      {/* Header */}
      <div className="home-header">
        <div className="home-greet">
          <div>
            <p className="home-greeting-text">Good morning 👋</p>
            <h1 className="home-username">Alex Johnson</h1>
          </div>
          <button className="home-avatar" onClick={onLogout} title="Sign out">
            AJ
          </button>
        </div>

        {/* Progress Card */}
        <div className="home-progress-card">
          <div className="progress-card-top">
            <div>
              <p className="progress-label">Today's Progress</p>
              <p className="progress-fraction">
                <span className="progress-done">{doneCount}</span>
                <span className="progress-total"> / {totalCount} tasks</span>
              </p>
            </div>
            <div className="progress-ring-wrap">
              <svg width="48" height="48" viewBox="0 0 48 48">
                <circle cx="24" cy="24" r="20" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="4"/>
                <circle
                  cx="24" cy="24" r="20"
                  fill="none"
                  stroke="url(#ringGrad)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 20}`}
                  strokeDashoffset={`${2 * Math.PI * 20 * (1 - progress / 100)}`}
                  transform="rotate(-90 24 24)"
                  style={{ transition: "stroke-dashoffset 0.6s ease" }}
                />
                <defs>
                  <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop stopColor="#4F46E5"/>
                    <stop offset="1" stopColor="#7C3AED"/>
                  </linearGradient>
                </defs>
              </svg>
              <span className="progress-pct">{progress}%</span>
            </div>
          </div>

          <div className="progress-bar-wrap">
            <div className="progress-bar-track">
              <div
                className="progress-bar-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="home-body">
        {/* Tabs */}
        <div className="home-tabs">
          {["all", "active", "done"].map((tab) => (
            <button
              key={tab}
              className={`home-tab ${activeTab === tab ? "home-tab-active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
              <span className="tab-count">
                {tab === "all" ? tasks.length : tab === "done" ? tasks.filter(t => t.done).length : tasks.filter(t => !t.done).length}
              </span>
            </button>
          ))}
        </div>

        {/* Task List */}
        <div className="home-tasklist">
          {filtered.length === 0 && (
            <div className="empty-state">
              <p className="empty-icon">✓</p>
              <p className="empty-text">All clear here.</p>
            </div>
          )}

          {filtered.map((task) => (
            <div
              key={task.id}
              className={`task-card ${task.done ? "task-done" : ""}`}
              onClick={() => toggleDone(task.id)}
            >
              <div className="task-check-col">
                <div className={`task-check ${task.done ? "task-check-done" : ""}`}>
                  {task.done && (
                    <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                      <path d="M2 6L5 9L10 3" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  )}
                </div>
              </div>

              <div className="task-body">
                <div className="task-row-top">
                  <p className="task-title">{task.title}</p>
                  <div
                    className="task-priority-dot"
                    style={{ background: PRIORITY_COLORS[task.priority] }}
                    title={`${task.priority} priority`}
                  />
                </div>

                <div className="task-meta">
                  <span
                    className="task-tag"
                    style={{
                      background: TAG_COLORS[task.tag]?.bg || "rgba(255,255,255,0.08)",
                      color: TAG_COLORS[task.tag]?.text || "var(--slate-300)",
                    }}
                  >
                    {task.tag}
                  </span>
                  <span className="task-project">{task.project}</span>
                  <span className="task-due">{task.due}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Task Sheet */}
      {showAdd && (
        <div className="add-overlay" onClick={() => setShowAdd(false)}>
          <div className="add-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="add-handle" />
            <h3 className="add-title">New Task</h3>
            <input
              className="input-field"
              type="text"
              placeholder="What needs to be done?"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTask()}
              autoFocus
            />
            <button className="btn-primary" onClick={addTask}>
              Add Task
            </button>
          </div>
        </div>
      )}

      {/* FAB */}
      <button className="home-fab" onClick={() => setShowAdd(true)} aria-label="Add task">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
          <line x1="12" y1="5" x2="12" y2="19"/>
          <line x1="5" y1="12" x2="19" y2="12"/>
        </svg>
      </button>

      {/* Bottom Nav */}
      <nav className="home-nav">
        <button className="nav-btn nav-btn-active">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            <polyline points="9,22 9,12 15,12 15,22"/>
          </svg>
          <span>Home</span>
        </button>
        <button className="nav-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="7" height="7"/>
            <rect x="14" y="3" width="7" height="7"/>
            <rect x="14" y="14" width="7" height="7"/>
            <rect x="3" y="14" width="7" height="7"/>
          </svg>
          <span>Projects</span>
        </button>
        <div className="nav-fab-space" />
        <button className="nav-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 20V10M12 20V4M6 20v-6"/>
          </svg>
          <span>Stats</span>
        </button>
        <button className="nav-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
          <span>Profile</span>
        </button>
      </nav>
    </div>
  );
}
