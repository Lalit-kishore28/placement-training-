import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { studentService } from '../services/api';
import { User, Mail, Building2, Calendar, Phone, ArrowLeft, Save, AlertCircle } from 'lucide-react';
import Toast from '../components/Toast';

const StudentForm = () => {
  const { id } = useParams();
  const isEditing = Boolean(id);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: '',
    year: 1,
    phone: '',
  });

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [error, setError] = useState('');
  const [toast, setToast] = useState({ message: '', type: 'info' });

  const navigate = useNavigate();

  useEffect(() => {
    if (isEditing) {
      const loadStudent = async () => {
        try {
          setFetching(true);
          const student = await studentService.getById(id);
          if (student) {
            setFormData({
              name: student.name || '',
              email: student.email || '',
              department: student.department || '',
              year: student.year || 1,
              phone: student.phone || '',
            });
          }
        } catch (err) {
          console.error('Failed to load student details:', err);
          setError('Could not retrieve student data.');
        } finally {
          setFetching(false);
        }
      };
      loadStudent();
    }
  }, [id, isEditing]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'year' ? parseInt(value, 10) || '' : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validations
    if (!formData.name.trim()) {
      setError('Student name is required.');
      return;
    }
    if (!formData.email.trim()) {
      setError('Student email is required.');
      return;
    }
    if (!formData.department.trim()) {
      setError('Department is required.');
      return;
    }
    if (!formData.year || formData.year < 1 || formData.year > 6) {
      setError('Please provide a valid year (1 - 6).');
      return;
    }
    if (!formData.phone.trim()) {
      setError('Contact phone number is required.');
      return;
    }

    try {
      setLoading(true);
      if (isEditing) {
        await studentService.update(id, formData);
        setToast({ message: 'Student updated successfully! Redirecting...', type: 'success' });
      } else {
        await studentService.create(formData);
        setToast({ message: 'Student added successfully! Redirecting...', type: 'success' });
      }

      setTimeout(() => {
        navigate('/students');
      }, 1200);
    } catch (err) {
      console.error('Save failed:', err);
      setError(
        err.response && err.response.data
          ? typeof err.response.data === 'string'
            ? err.response.data
            : 'Failed to save student record.'
          : 'Could not connect to backend server.'
      );
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="page-wrapper" style={{ textAlign: 'center', padding: '5rem 0', color: '#64748b' }}>
        <span className="spinner spinner-dark" />
        <p style={{ marginTop: '0.75rem', fontSize: '0.9rem' }}>Loading student information...</p>
      </div>
    );
  }

  return (
    <div className="page-wrapper" style={{ maxWidth: '800px' }}>
      <Toast message={toast.message} type={toast.type} onClose={() => setToast({ message: '', type: 'info' })} />

      {/* Header with back link */}
      <div style={{ marginBottom: '2rem' }}>
        <Link
          to="/students"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            color: '#64748b',
            fontSize: '0.875rem',
            fontWeight: 600,
            marginBottom: '0.75rem',
            textDecoration: 'none',
          }}
        >
          <ArrowLeft size={16} />
          <span>Back to Students</span>
        </Link>
        <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0f172a', letterSpacing: '-0.02em' }}>
          {isEditing ? `Edit Student: ${formData.name || `#${id}`}` : 'Add New Student'}
        </h2>
        <p style={{ color: '#64748b', fontSize: '0.9rem', marginTop: '0.2rem' }}>
          {isEditing
            ? 'Update the student profile details below and save changes.'
            : 'Fill in the information below to register a new student.'}
        </p>
      </div>

      {error && (
        <div
          style={{
            padding: '1rem',
            backgroundColor: '#fef2f2',
            borderLeft: '4px solid #ef4444',
            borderRadius: '8px',
            color: '#991b1b',
            fontSize: '0.875rem',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <AlertCircle size={18} style={{ flexShrink: 0 }} />
          <span>{error}</span>
        </div>
      )}

      {/* Form Card */}
      <div className="saas-card">
        <form onSubmit={handleSubmit}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem' }}>
            {/* Full Name */}
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <div style={{ position: 'relative' }}>
                <User
                  size={18}
                  color="#94a3b8"
                  style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}
                />
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  style={{ paddingLeft: '2.5rem' }}
                  placeholder="e.g. Kanimozhi"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Email Address */}
            <div className="form-group">
              <label className="form-label">Email Address *</label>
              <div style={{ position: 'relative' }}>
                <Mail
                  size={18}
                  color="#94a3b8"
                  style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}
                />
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  style={{ paddingLeft: '2.5rem' }}
                  placeholder="e.g. kanimozhi@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Department */}
            <div className="form-group">
              <label className="form-label">Department *</label>
              <div style={{ position: 'relative' }}>
                <Building2
                  size={18}
                  color="#94a3b8"
                  style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}
                />
                <input
                  type="text"
                  name="department"
                  className="form-control"
                  style={{ paddingLeft: '2.5rem' }}
                  placeholder="e.g. Computer Science, AI, Mechanical"
                  value={formData.department}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Year of Study */}
            <div className="form-group">
              <label className="form-label">Academic Year (1 - 6) *</label>
              <div style={{ position: 'relative' }}>
                <Calendar
                  size={18}
                  color="#94a3b8"
                  style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}
                />
                <select
                  name="year"
                  className="form-control"
                  style={{ paddingLeft: '2.5rem' }}
                  value={formData.year}
                  onChange={handleChange}
                  required
                >
                  <option value={1}>1st Year (Freshman)</option>
                  <option value={2}>2nd Year (Sophomore)</option>
                  <option value={3}>3rd Year (Junior)</option>
                  <option value={4}>4th Year (Senior)</option>
                  <option value={5}>5th Year (Postgraduate)</option>
                </select>
              </div>
            </div>

            {/* Phone */}
            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label className="form-label">Phone Number *</label>
              <div style={{ position: 'relative' }}>
                <Phone
                  size={18}
                  color="#94a3b8"
                  style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}
                />
                <input
                  type="tel"
                  name="phone"
                  className="form-control"
                  style={{ paddingLeft: '2.5rem' }}
                  placeholder="e.g. 9876543210"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: '1rem',
              marginTop: '1.5rem',
              paddingTop: '1.5rem',
              borderTop: '1px solid #e2e8f0',
            }}
          >
            <Link to="/students" className="btn btn-secondary">
              Cancel
            </Link>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner" />
                  <span>Saving record...</span>
                </>
              ) : (
                <>
                  <Save size={16} />
                  <span>{isEditing ? 'Update Student' : 'Save Student'}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudentForm;
