import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { studentService } from '../services/api';
import { Users, Building2, Calendar, UserPlus, ArrowRight, RefreshCw, AlertCircle } from 'lucide-react';

const Dashboard = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await studentService.getAll();
      setStudents(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Failed to load dashboard data:', err);
      setError('Unable to load student metrics from server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Compute metrics from actual database records
  const totalStudents = students.length;

  const departmentCounts = students.reduce((acc, student) => {
    const dept = student.department ? student.department.trim() : 'Unassigned';
    acc[dept] = (acc[dept] || 0) + 1;
    return acc;
  }, {});

  const totalDepartments = Object.keys(departmentCounts).length;

  // Year distribution
  const yearCounts = students.reduce((acc, s) => {
    const yr = s.year || 'N/A';
    acc[yr] = (acc[yr] || 0) + 1;
    return acc;
  }, {});

  // Recent 5 students (reversed or sorted by ID descending)
  const recentStudents = [...students].reverse().slice(0, 5);

  return (
    <div className="page-wrapper">
      {/* Page Title & Quick Actions */}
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
            System Dashboard
          </h2>
          <p style={{ color: '#64748b', fontSize: '0.9rem', marginTop: '0.2rem' }}>
            Live metrics and student records overview
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button
            className="btn btn-secondary btn-sm"
            onClick={fetchDashboardData}
            title="Refresh Data"
            disabled={loading}
          >
            <RefreshCw size={16} className={loading ? 'spinner spinner-dark' : ''} />
            <span>Refresh</span>
          </button>
          <Link to="/students/new" className="btn btn-primary btn-sm">
            <UserPlus size={16} />
            <span>Add Student</span>
          </Link>
        </div>
      </div>

      {error && (
        <div
          style={{
            padding: '1rem',
            backgroundColor: '#fef2f2',
            borderLeft: '4px solid #ef4444',
            borderRadius: '8px',
            color: '#991b1b',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
          }}
        >
          <AlertCircle size={20} />
          <span>{error}</span>
        </div>
      )}

      {/* Metrics Row */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.5rem',
          marginBottom: '2rem',
        }}
      >
        {/* Total Students Card */}
        <div className="saas-card" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div
            style={{
              width: '54px',
              height: '54px',
              borderRadius: '12px',
              backgroundColor: '#eff6ff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Users size={28} color="#2563eb" />
          </div>
          <div>
            <div style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b', textTransform: 'uppercase' }}>
              Total Students
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#0f172a', lineHeight: 1.2 }}>
              {loading ? '-' : totalStudents}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#10b981', fontWeight: 600, marginTop: '0.2rem' }}>
              Active Database Records
            </div>
          </div>
        </div>

        {/* Departments Card */}
        <div className="saas-card" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div
            style={{
              width: '54px',
              height: '54px',
              borderRadius: '12px',
              backgroundColor: '#ecfdf5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Building2 size={28} color="#059669" />
          </div>
          <div>
            <div style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b', textTransform: 'uppercase' }}>
              Departments
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#0f172a', lineHeight: 1.2 }}>
              {loading ? '-' : totalDepartments}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 500, marginTop: '0.2rem' }}>
              Enrolled disciplines
            </div>
          </div>
        </div>

        {/* Academic Years Active Card */}
        <div className="saas-card" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div
            style={{
              width: '54px',
              height: '54px',
              borderRadius: '12px',
              backgroundColor: '#faf5ff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Calendar size={28} color="#7e22ce" />
          </div>
          <div>
            <div style={{ fontSize: '0.825rem', fontWeight: 600, color: '#64748b', textTransform: 'uppercase' }}>
              Academic Years
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 800, color: '#0f172a', lineHeight: 1.2 }}>
              {loading ? '-' : Object.keys(yearCounts).length}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 500, marginTop: '0.2rem' }}>
              Active cohorts
            </div>
          </div>
        </div>
      </div>

      {/* Grid: Department Distribution + Recent Students */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '1.5rem' }}>
        {/* Department Breakdown */}
        <div className="saas-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: '#0f172a' }}>
              Department Distribution
            </h3>
            <span style={{ fontSize: '0.8rem', color: '#64748b' }}>
              {totalDepartments} Total
            </span>
          </div>

          {loading ? (
            <div style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>Loading breakdown...</div>
          ) : totalStudents === 0 ? (
            <div style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>
              No students recorded yet. Add your first student to see department statistics!
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {Object.entries(departmentCounts).map(([dept, count]) => {
                const percentage = Math.round((count / totalStudents) * 100);
                return (
                  <div key={dept}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.35rem' }}>
                      <span style={{ fontWeight: 600, color: '#1e293b' }}>{dept}</span>
                      <span style={{ color: '#64748b', fontWeight: 500 }}>
                        {count} ({percentage}%)
                      </span>
                    </div>
                    <div style={{ height: '8px', backgroundColor: '#e2e8f0', borderRadius: '4px', overflow: 'hidden' }}>
                      <div
                        style={{
                          height: '100%',
                          width: `${percentage}%`,
                          backgroundColor: '#1e3a8a',
                          borderRadius: '4px',
                          transition: 'width 0.5s ease-in-out',
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Recent Students Table */}
        <div className="saas-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 700, color: '#0f172a' }}>
              Recent Student Records
            </h3>
            <Link
              to="/students"
              style={{
                fontSize: '0.85rem',
                color: '#2563eb',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem',
              }}
            >
              <span>View All</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          {loading ? (
            <div style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>Loading recent students...</div>
          ) : recentStudents.length === 0 ? (
            <div style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>
              No students found. Click "Add Student" to create your first entry.
            </div>
          ) : (
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Department</th>
                    <th>Year</th>
                  </tr>
                </thead>
                <tbody>
                  {recentStudents.map((student) => (
                    <tr key={student.id}>
                      <td style={{ fontWeight: 700, color: '#1e3a8a' }}>#{student.id}</td>
                      <td>
                        <div style={{ fontWeight: 600, color: '#0f172a' }}>{student.name}</div>
                        <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{student.email}</div>
                      </td>
                      <td>
                        <span className="badge badge-blue">{student.department}</span>
                      </td>
                      <td>Year {student.year}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
