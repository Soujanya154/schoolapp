"use client";
import { useState } from "react";

export default function ContactPage() {
  const [message, setMessage] = useState("");

  async function handleSubmit(e: any) {
    e.preventDefault();

    await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message }),
    });

    alert("Message sent successfully");
    setMessage("");
  }

  return (
    <section className="max-w-xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold mb-6 text-blue-800">
        Contact Us
      </h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <textarea
          className="w-full border rounded p-3"
          placeholder="Enter your message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />

        <button className="bg-blue-700 text-white px-6 py-2 rounded hover:bg-blue-800">
          Send Message
        </button>
      </form>
    </section>
  );
}
