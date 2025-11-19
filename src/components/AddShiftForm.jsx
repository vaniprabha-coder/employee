import React, { useState } from 'react';
import './AddShiftForm.css';

function AddShiftForm() {
  const [formData, setFormData] = useState({
    name: '',
    role: '',
    startTime: '',
    endTime: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Shift added for ${formData.name}`);
    setFormData({ name: '', role: '', startTime: '', endTime: '' });
  };

  return (
    <section className="add-shift-section">
      <h2>Add New Shift</h2>
      <form onSubmit={handleSubmit} className="add-shift-form">
        <input
          type="text"
          name="name"
          placeholder="Employee Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="role"
          placeholder="Role"
          value={formData.role}
          onChange={handleChange}
          required
        />
        <input
          type="time"
          name="startTime"
          value={formData.startTime}
          onChange={handleChange}
          required
        />
        <input
          type="time"
          name="endTime"
          value={formData.endTime}
          onChange={handleChange}
          required
        />
        <button type="submit">Add Shift</button>
      </form>
    </section>
  );
}

export default AddShiftForm;