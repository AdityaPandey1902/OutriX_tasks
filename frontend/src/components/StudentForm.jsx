import React from "react";

export default function StudentForm({ form, setForm, handleSubmit }) {
  return (
    <form onSubmit={handleSubmit} className="p-3 border rounded space-y-2">
      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        required
      />
      <input
        placeholder="Age"
        value={form.age}
        onChange={(e) => setForm({ ...form, age: e.target.value })}
        type="number"
      />
      <input
        placeholder="Course"
        value={form.course}
        onChange={(e) => setForm({ ...form, course: e.target.value })}
      />
      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        type="email"
      />
      <button type="submit">💾 Save</button>
    </form>
  );
}
