import React from 'react';

interface StatusDisplayProps {
  type: 'loading' | 'success' | 'error' | '';
  message: string;
}

export const StatusDisplay: React.FC<StatusDisplayProps> = ({ type, message }) => {
  if (!type || !message) return null;

  return (
    <div className={`status ${type}`}>
      {type === 'loading' && <span className="spinner"></span>}
      {message}
    </div>
  );
};
