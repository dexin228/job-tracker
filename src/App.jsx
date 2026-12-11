import { useEffect, useState } from "react";
import "./App.css";

const STATUSES = ["Applied", "Interview", "Offer", "Rejected"];
const STORAGE_KEY = "job-tracker-items";
const EMPTY_FORM = { company: "", position: "", link: "" };

function loadItems() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
  } catch {
    return [];
  }
}

export default function App() {
  const [items, setItems] = useState(loadItems);
  const [filter, setFilter] = useState("All");
  const [form, setForm] = useState(EMPTY_FORM);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!form.company.trim() || !form.position.trim()) return;

    const newItem = {
      id: crypto.randomUUID(),
      company: form.company.trim(),
      position: form.position.trim(),
      link: form.link.trim(),
      status: "Applied",
      date: new Date().toISOString().slice(0, 10),
    };
    setItems((prev) => [newItem, ...prev]);
    setForm(EMPTY_FORM);
  }

  function updateStatus(id, status) {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
  }

  function removeItem(id) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  const visibleItems =
    filter === "All" ? items : items.filter((item) => item.status === filter);

  return (
    <main className="page">
      <header className="header">
        <h1>Job tracker</h1>
        <p>Keep track of every application and where it stands.</p>
      </header>

      <form className="form" onSubmit={handleSubmit}>
        <input
          name="company"
          placeholder="Company"
          value={form.company}
          onChange={handleChange}
          required
        />
        <input
          name="position"
          placeholder="Position"
          value={form.position}
          onChange={handleChange}
          required
        />
        <input
          name="link"
          type="url"
          placeholder="Job link (optional)"
          value={form.link}
          onChange={handleChange}
        />
        <button type="submit">Add application</button>
      </form>

      <nav className="filters" aria-label="Filter by status">
        {["All", ...STATUSES].map((status) => {
          const count =
            status === "All"
              ? items.length
              : items.filter((item) => item.status === status).length;
          return (
            <button
              key={status}
              type="button"
              className={filter === status ? "chip active" : "chip"}
              onClick={() => setFilter(status)}
            >
              {status} ({count})
            </button>
          );
        })}
      </nav>

      {visibleItems.length === 0 ? (
        <p className="empty">
          {items.length === 0
            ? "No applications yet. Add your first one above."
            : `No applications with status "${filter}".`}
        </p>
      ) : (
        <ul className="list">
          {visibleItems.map((item) => (
            <li key={item.id} className="row">
              <div className="info">
                <strong>{item.position}</strong>
                <span>
                  {item.company}, applied {item.date}
                </span>
                {item.link && (
                  <a href={item.link} target="_blank" rel="noreferrer">
                    Open job post
                  </a>
                )}
              </div>
              <select
                value={item.status}
                onChange={(event) => updateStatus(item.id, event.target.value)}
                aria-label={`Status for ${item.position} at ${item.company}`}
              >
                {STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
              <button
                type="button"
                className="remove"
                onClick={() => removeItem(item.id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
