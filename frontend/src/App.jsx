import React, { useEffect, useState } from "react";
import { getStudents, addStudent, updateStudent, deleteStudent } from "./api";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: "", age: "", course: "", email: "" });
  const [editingId, setEditingId] = useState(null);

  const loadStudents = async () => {
    const data = await getStudents();
    setStudents(data);
  };

  useEffect(() => { loadStudents(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await updateStudent(editingId, form);
      setEditingId(null);
    } else {
      await addStudent(form);
    }
    setForm({ name: "", age: "", course: "", email: "" });
    loadStudents();
  };

  const handleEdit = (student) => {
    setEditingId(student._id);
    setForm(student);
  };

  const handleDelete = async (id) => {
    await deleteStudent(id);
    loadStudents();
  };

  return (
    <div className="p-4">
      <h1>🎓 Student Management System</h1>
      <StudentForm form={form} setForm={setForm} handleSubmit={handleSubmit} />
      <hr />
      <StudentList students={students} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
}
