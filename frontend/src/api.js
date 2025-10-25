import axios from "axios";

const API = "http://localhost:5000/api/students";

export const getStudents = async () => (await axios.get(API)).data;
export const addStudent = async (data) => await axios.post(API, data);
export const updateStudent = async (id, data) => await axios.put(`${API}/${id}`, data);
export const deleteStudent = async (id) => await axios.delete(`${API}/${id}`);
