import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const Toast = ({ message, type = 'info', onClose }) => {
  if (!message) return null;

  const bgStyles = {
    success: 'border-emerald-500 bg-emerald-50 text-emerald-900',
    error: 'border-red-500 bg-red-50 text-red-900',
    info: 'border-blue-500 bg-blue-50 text-blue-900',
  };

  const icons = {
    success: <CheckCircle2 size={18} color="#059669" />,
    error: <AlertCircle size={18} color="#dc2626" />,
    info: <Info size={18} color="#2563eb" />,
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: '1.5rem',
        right: '1.5rem',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '0.875rem 1.25rem',
        background: type === 'success' ? '#ecfdf5' : type === 'error' ? '#fef2f2' : '#eff6ff',
        borderLeft: `4px solid ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'}`,
        borderRadius: '8px',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        color: '#1e293b',
        fontSize: '0.9rem',
        fontWeight: '500',
        minWidth: '280px',
        maxWidth: '420px',
        animation: 'slideIn 0.25s ease-out',
      }}
    >
      <div>{icons[type]}</div>
      <div style={{ flex: 1 }}>{message}</div>
      {onClose && (
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: '2px',
            color: '#64748b',
          }}
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
};

export default Toast;
