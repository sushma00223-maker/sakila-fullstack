import React from 'react';

const tableStyle = {
  width: '100%',
  borderCollapse: 'collapse',
  margin: '1em 0',
  boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
};
const thStyle = {
  background: '#f4f4f4',
  padding: '10px',
  border: '1px solid #ddd',
  fontWeight: 'bold',
};
const tdStyle = {
  padding: '10px',
  border: '1px solid #ddd',
  textAlign: 'center',
};

const Table = ({ columns, data }) => {
  return (
    <table style={tableStyle}>
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={col} style={thStyle}>{col}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, idx) => (
          <tr key={idx}>
            {columns.map((col) => (
              <td key={col} style={tdStyle}>{row[col]}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default Table;
