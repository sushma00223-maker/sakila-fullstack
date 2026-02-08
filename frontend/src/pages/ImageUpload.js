import React, { useState } from 'react';
import FileUpload from '../components/FileUpload';
import { apiUpload } from '../utils/api';

const ImageUpload = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [uploadedUrl, setUploadedUrl] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const f = e.target.files[0];
    setFile(f);
    setPreview(f ? URL.createObjectURL(f) : null);
    setUploadedUrl(null);
    setError(null);
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      const res = await apiUpload('/upload/image', file, 'image');
      setUploadedUrl(res.url);
    } catch (err) {
      setError('Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Image Upload</h2>
      <FileUpload onChange={handleChange} accept="image/*" />
      {preview && (
        <div style={{marginTop:16}}>
          <img src={preview} alt="preview" style={{maxHeight:150}} />
        </div>
      )}
      <button onClick={handleUpload} disabled={!file || loading} style={{marginTop:16,padding:'8px 16px'}}>Upload</button>
      {uploadedUrl && (
        <div style={{marginTop:16}}>
          <span>Uploaded URL: </span>
          <a href={uploadedUrl} target="_blank" rel="noopener noreferrer">{uploadedUrl}</a>
          <div><img src={uploadedUrl} alt="uploaded" style={{maxHeight:100,marginTop:8}} /></div>
        </div>
      )}
      {error && <div style={{color:'red'}}>{error}</div>}
    </div>
  );
};

export default ImageUpload;
