import React, { useState } from 'react';
import FileUpload from '../components/FileUpload';
import { apiUpload } from '../utils/api';

const ExcelUploadMerge = () => {
  const [file, setFile] = useState(null);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFile(e.target.files[0]);
    setSuccess(null);
    setError(null);
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      await apiUpload('/upload/excel', file, 'file');
      setSuccess('Excel uploaded and merged successfully!');
    } catch {
      setError('Upload/merge failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Excel Upload/Merge</h2>
      <FileUpload onChange={handleChange} accept=".xlsx,.xls" />
      <button onClick={handleUpload} disabled={!file || loading} style={{marginTop:16,padding:'8px 16px'}}>Upload & Merge</button>
      {success && <div style={{color:'green',marginTop:8}}>{success}</div>}
      {error && <div style={{color:'red',marginTop:8}}>{error}</div>}
    </div>
  );
};

export default ExcelUploadMerge;
