import React from 'react';
import AdminUsers from './AdminUsers';
import AdminQuestions from './AdminQuestions';
import AdminExams from './AdminExams';

function AdminPanel() {
  return (
    <div style={{ padding: 32 }}>
      <h2>Admin Paneli</h2>
      <AdminUsers />
      <AdminQuestions />
      <AdminExams />
    </div>
  );
}

export default AdminPanel;
