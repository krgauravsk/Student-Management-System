import React, { useState, useEffect } from 'react';
import { listStudents, createStudent, updateStudent, deleteStudent } from '../services/StudentService';
import { StudentModal } from './StudentModal';

export const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [globalError, setGlobalError] = useState('');

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const response = await listStudents();
      setStudents(response.data);
      setGlobalError('');
    } catch (error) {
      console.error('Error fetching students:', error);
      setGlobalError('Failed to connect to backend server. Make sure Spring Boot is running on port 8080.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleCreateOrUpdate = async (formData) => {
    if (selectedStudent) {
      await updateStudent(selectedStudent.id, formData);
    } else {
      await createStudent(formData);
    }
    fetchStudents();
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      try {
        await deleteStudent(id);
        fetchStudents();
      } catch (err) {
        alert('Failed to delete student.');
      }
    }
  };

  const filteredStudents = students.filter(
    (s) =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (s.course && s.course.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="card">
      <div className="actions-bar">
        <input
          type="text"
          className="search-input"
          placeholder="🔍 Search students by name, email, or course..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button
          className="btn btn-primary"
          onClick={() => {
            setSelectedStudent(null);
            setIsModalOpen(true);
          }}
        >
          ➕ Add Student
        </button>
      </div>

      {globalError && <div className="error-banner">{globalError}</div>}

      {loading ? (
        <div className="empty-state">Loading students list...</div>
      ) : filteredStudents.length === 0 ? (
        <div className="empty-state">
          {students.length === 0
            ? 'No students found in database. Click "Add Student" to create your first record!'
            : 'No matching students found for your search query.'}
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Course</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td>#{student.id}</td>
                  <td style={{ fontWeight: 600 }}>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.phone || '—'}</td>
                  <td>
                    {student.course ? (
                      <span className="badge">{student.course}</span>
                    ) : (
                      '—'
                    )}
                  </td>
                  <td className="actions-cell">
                    <button
                      className="btn btn-secondary"
                      style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}
                      onClick={() => {
                        setSelectedStudent(student);
                        setIsModalOpen(true);
                      }}
                    >
                      ✏️ Edit
                    </button>
                    <button
                      className="btn btn-danger"
                      style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}
                      onClick={() => handleDelete(student.id, student.name)}
                    >
                      🗑️ Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <StudentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateOrUpdate}
        initialData={selectedStudent}
      />
    </div>
  );
};
