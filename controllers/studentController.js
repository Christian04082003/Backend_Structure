const students = require('../models/student');

exports.getAllStudents = (req, res) => {
  res.json(students);
};

exports.createStudent = (req, res) => {
  const student = req.body;
  students.push(student);
  res.status(201).json(student);
};

exports.getStudentById = (req, res) => {
  const student = students.find(s => s.id === req.params.id);
  if (!student) return res.status(404).json({ message: 'Student not found' });
  res.json(student);
};
