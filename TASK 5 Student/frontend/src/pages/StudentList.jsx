import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { studentService } from '../services/api';
import { Search, UserPlus, Edit2, Trash2, Mail, Phone, BookOpen, AlertCircle, RefreshCw, Filter } from 'lucide-react';
import Modal from '../components/Modal';
import Toast from '../components/Toast';

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('All');
  const [selectedYear, setSelectedYear] = useState('All');
  
  // Modal state
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState(null);

  // Toast state
  const [toast, setToast] = useState({ message: '', type: 'info' });

  const navigate = useNavigate();

  const fetchStudents = async () => {
    try {
      setLoading(true);
      const data = await studentService.getAll();
      setStudents(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to fetch students:', err);
      setToast({ message: 'Error loading students from server.', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const openDeleteModal = (student) => {
    setStudentToDelete(student);
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!studentToDelete) return;
    try {
      await studentService.delete(studentToDelete.id);
      setStudents((prev) => prev.filter((s) => s.id !== studentToDelete.id));
      setToast({ message: `Student "${studentToDelete.name}" deleted successfully.`, type: 'success' });
    } catch (err) {
      console.error('Delete failed:', err);
      setToast({ message: 'Failed to delete student.', type: 'error' });
    } finally {
      setDeleteModalOpen(false);
      setStudentToDelete(null);
    }
  };

  // Distinct departments for filter
  const departments = ['All', ...new Set(students.map((s) => s.department).filter(Boolean))];

  // Filtering
  const filteredStudents = students.filter((student) => {
    const matchesSearch =
      (student.name && student.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (student.email && student.email.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (student.phone && student.phone.includes(searchQuery));

    const matchesDept = selectedDept === 'All' || student.department === selectedDept;
    const matchesYear = selectedYear === 'All' || String(student.year) === selectedYear;

    return matchesSearch && matchesDept && matchesYear;
  });

  return (
    <div className="page-wrapper">
      {/* Toast Notification */}
      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: '', type: 'info' })}
      />

      {/* Confirmation Modal */}
      <Modal
        isOpen={deleteModalOpen}
        title="Confirm Student Deletion"
        message={`Are you sure you want to permanently delete student ${studentToDelete?.name} (ID: #${studentToDelete?.id})? This action cannot be undone.`}
        confirmText="Delete Record"
        cancelText="Cancel"
        isDanger={true}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteModalOpen(false)}
      />

      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '2rem',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <div>
          <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.02em' }}>
            Student Directory
          </h2>
          <p style={{ color: '#64748b', fontSize: '0.9rem', marginTop: '0.2rem' }}>
            Manage, search, edit and register students
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn btn-secondary btn-sm" onClick={fetchStudents} title="Reload list">
            <RefreshCw size={16} className={loading ? 'spinner spinner-dark' : ''} />
            <span>Refresh</span>
          </button>
          <Link to="/students/new" className="btn btn-primary btn-sm">
            <UserPlus size={16} />
            <span>Add Student</span>
          </Link>
        </div>
      </div>

      {/* Filters & Search Bar */}
      <div
        className="saas-card"
        style={{
          marginBottom: '1.5rem',
          padding: '1.25rem',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1rem',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Search Input */}
        <div style={{ position: 'relative', flex: '1', minWidth: '260px' }}>
          <Search
            size={18}
            color="#94a3b8"
            style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}
          />
          <input
            type="text"
            className="form-control"
            style={{ paddingLeft: '2.5rem' }}
            placeholder="Search by name, email or phone..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Department Filter */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Filter size={16} color="#64748b" />
          <select
            className="form-control"
            style={{ width: 'auto', minWidth: '160px', padding: '0.55rem 0.75rem' }}
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
          >
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept === 'All' ? 'All Departments' : dept}
              </option>
            ))}
          </select>
        </div>

        {/* Year Filter */}
        <div>
          <select
            className="form-control"
            style={{ width: 'auto', minWidth: '120px', padding: '0.55rem 0.75rem' }}
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
          >
            <option value="All">All Years</option>
            <option value="1">Year 1</option>
            <option value="2">Year 2</option>
            <option value="3">Year 3</option>
            <option value="4">Year 4</option>
            <option value="5">Year 5</option>
          </select>
        </div>
      </div>

      {/* Main Table */}
      <div className="table-responsive">
        <table className="data-table">
          <thead>
            <tr>
              <th style={{ width: '80px' }}>ID</th>
              <th>Student Details</th>
              <th>Department</th>
              <th>Year</th>
              <th>Phone</th>
              <th style={{ textAlign: 'right', width: '130px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', padding: '3rem', color: '#94a3b8' }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span className="spinner spinner-dark" />
                    <span>Loading student records...</span>
                  </div>
                </td>
              </tr>
            ) : filteredStudents.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', padding: '3.5rem 1rem' }}>
                  <div style={{ maxWidth: '320px', margin: '0 auto', color: '#64748b' }}>
                    <div
                      style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '50%',
                        backgroundColor: '#f1f5f9',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '0.75rem',
                      }}
                    >
                      <BookOpen size={24} color="#94a3b8" />
                    </div>
                    <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#1e293b', marginBottom: '0.25rem' }}>
                      No students found
                    </h4>
                    <p style={{ fontSize: '0.85rem', color: '#94a3b8', marginBottom: '1rem' }}>
                      {searchQuery || selectedDept !== 'All' || selectedYear !== 'All'
                        ? 'Try clearing your search filters to view records.'
                        : 'Your student database is empty. Click below to add a student.'}
                    </p>
                    <Link to="/students/new" className="btn btn-primary btn-sm">
                      <UserPlus size={16} />
                      <span>Add First Student</span>
                    </Link>
                  </div>
                </td>
              </tr>
            ) : (
              filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td style={{ fontWeight: 700, color: '#1e3a8a' }}>#{student.id}</td>
                  <td>
                    <div style={{ fontWeight: 700, color: '#0f172a', fontSize: '0.925rem' }}>
                      {student.name}
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        color: '#64748b',
                        fontSize: '0.8rem',
                        marginTop: '0.15rem',
                      }}
                    >
                      <Mail size={13} />
                      <span>{student.email}</span>
                    </div>
                  </td>
                  <td>
                    <span className="badge badge-blue">{student.department}</span>
                  </td>
                  <td>
                    <span className="badge badge-purple">Year {student.year}</span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#475569', fontSize: '0.85rem' }}>
                      <Phone size={13} color="#94a3b8" />
                      <span>{student.phone || 'N/A'}</span>
                    </div>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'inline-flex', gap: '0.5rem' }}>
                      <button
                        className="btn btn-secondary btn-sm"
                        style={{ padding: '0.35rem 0.5rem' }}
                        title="Edit Details"
                        onClick={() => navigate(`/students/edit/${student.id}`)}
                      >
                        <Edit2 size={15} color="#2563eb" />
                      </button>
                      <button
                        className="btn btn-secondary btn-sm"
                        style={{ padding: '0.35rem 0.5rem' }}
                        title="Delete Student"
                        onClick={() => openDeleteModal(student)}
                      >
                        <Trash2 size={15} color="#ef4444" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Records Count Footer */}
      {!loading && filteredStudents.length > 0 && (
        <div style={{ marginTop: '1rem', fontSize: '0.825rem', color: '#64748b', textAlign: 'right' }}>
          Showing {filteredStudents.length} of {students.length} students
        </div>
      )}
    </div>
  );
};

export default StudentList;
