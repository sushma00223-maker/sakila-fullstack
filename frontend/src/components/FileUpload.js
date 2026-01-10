import React from 'react';

const FileUpload = ({ onChange, accept }) => (
  <input type="file" accept={accept} onChange={onChange} />
);

export default FileUpload;
