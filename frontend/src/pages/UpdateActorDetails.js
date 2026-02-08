import React, { useState } from 'react';
import Modal from '../components/Modal';
import { apiPut } from '../utils/api';

const UpdateActorDetails = () => {
  const [actorId, setActorId] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);
    try {
      await apiPut(`/actors/${actorId}`, { first_name: firstName, last_name: lastName });
      setSuccess('Actor details updated!');
      closeModal();
    } catch {
      setError('Failed to update actor.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Update Actor Details</h2>
      <input type="number" placeholder="Actor ID" value={actorId} onChange={e => setActorId(e.target.value)} style={{marginRight:8}} />
      <button onClick={openModal} disabled={!actorId}>Edit</button>
      <Modal isOpen={modalOpen} onClose={closeModal}>
        <form onSubmit={handleSubmit}>
          <div>
            <input type="text" placeholder="First Name" value={firstName} onChange={e => setFirstName(e.target.value)} required style={{marginBottom:8}} />
          </div>
          <div>
            <input type="text" placeholder="Last Name" value={lastName} onChange={e => setLastName(e.target.value)} required style={{marginBottom:8}} />
          </div>
          <button type="submit" disabled={loading}>Update</button>
        </form>
      </Modal>
      {success && <div style={{color:'green',marginTop:8}}>{success}</div>}
      {error && <div style={{color:'red',marginTop:8}}>{error}</div>}
    </div>
  );
};

export default UpdateActorDetails;
