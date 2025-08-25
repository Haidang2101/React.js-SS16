import React from 'react';

function SubjectList() {
  const subjects = ['Toán', 'Văn', 'Anh', 'Hóa', 'Sinh'];

  return (
    <div
      style={{
        backgroundColor: '#0f0f0f',
        padding: '24px',
        borderRadius: '8px',
        maxWidth: '400px',
        margin: 'auto',
        color: 'white',
      }}
    >
      <h2 style={{ fontSize: '24px', marginBottom: '16px' }}>📚 Danh sách môn học</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {subjects.map((subject, index) => (
          <li
            key={index}
            style={{
              backgroundColor: '#e3f2fd',
              color: '#0d47a1',
              padding: '12px',
              marginBottom: '8px',
              borderRadius: '6px',
              textAlign: 'center',
              fontWeight: 'bold',
            }}
          >
            {subject}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SubjectList;
