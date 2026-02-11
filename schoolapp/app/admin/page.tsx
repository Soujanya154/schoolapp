"use client";
import { useState, useEffect } from "react";

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [messages, setMessages] = useState<{ message: string; date: string }[]>([]);

  // Handle admin login
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (password === "admin123") {
      setLoggedIn(true);
    } else {
      alert("Invalid Password");
    }
  };

  // Fetch messages from backend after login
  useEffect(() => {
    if (loggedIn) {
      fetch("/api/messages")
        .then((res) => res.json())
        .then((data) => setMessages(data))
        .catch((err) => console.error(err));
    }
  }, [loggedIn]);

  // If not logged in → show login form
  if (!loggedIn) {
    return (
      <section className="max-w-md mx-auto px-6 py-20">
        <h1 className="text-3xl font-bold mb-6 text-center text-blue-800">
          Admin Login
        </h1>

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="password"
            placeholder="Enter admin password"
            className="w-full border p-3 rounded"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button className="w-full bg-blue-700 text-white py-2 rounded hover:bg-blue-800 transition">
            Login
          </button>
        </form>
      </section>
    );
  }

  // After login → show messages
  return (
    <section className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold mb-6 text-blue-800">Contact Form Messages</h1>

      {messages.length === 0 ? (
        <p className="text-gray-600">No messages yet.</p>
      ) : (
        <ul className="space-y-4">
          {messages
            .slice() // create a copy to sort
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()) // latest first
            .map((m, i) => (
              <li
                key={i}
                className="border p-4 rounded shadow bg-white flex justify-between items-center"
              >
                <span>{m.message}</span>
                <span className="text-gray-400 text-sm">
                  {new Date(m.date).toLocaleString()}
                </span>
              </li>
            ))}
        </ul>
      )}
    </section>
  );
}
