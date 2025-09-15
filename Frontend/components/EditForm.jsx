import React, { useEffect, useState } from 'react';
import { Save, X } from 'lucide-react';

/**
 * EditForm Component
 * Handles the edit logic and update request internally.
 * Props:
 * - donor: The donor being edited
 * - setEditId: Function to exit editing mode
 * - fetchRecords: Function to refresh donor list
 */
const EditForm = ({ donor, setEditId, fetchRecords }) => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    blood_group: '',
    location: '',
    phone: '',
  });

  // Populate form data when donor changes
  useEffect(() => {
    if (donor) {
      setFormData({ ...donor });
    }
  }, [donor]);

  // PUT request to update donor info
  const handleUpdate = async () => {
    try {
      await fetch(`http://localhost:4000/blood/${donor._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      setEditId(null);
      fetchRecords();
    } catch (error) {
      console.error('Update Error:', error);
    }
  };

  // Cancel editing
  const handleCancel = () => {
    setEditId(null);
  };

  return (
    <div className="space-y-3 text-sm">
      <input
        type="text"
        value={formData.name}
        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        placeholder="Full Name"
        className="w-full border px-3 py-1 rounded-md"
      />
      <input
        type="text"
        value={formData.blood_group}
        onChange={(e) => setFormData({ ...formData, blood_group: e.target.value })}
        placeholder="Blood Group"
        className="w-full border px-3 py-1 rounded-md"
      />
      <input
        type="number"
        value={formData.age}
        onChange={(e) => setFormData({ ...formData, age: e.target.value })}
        placeholder="Age"
        className="w-full border px-3 py-1 rounded-md"
      />
      <input
        type="text"
        value={formData.location}
        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
        placeholder="Location"
        className="w-full border px-3 py-1 rounded-md"
      />
      <input
        type="text"
        value={formData.phone}
        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
        placeholder="Phone"
        className="w-full border px-3 py-1 rounded-md"
      />

      <div className="flex justify-center gap-4 pt-2 border-t mt-4">
        <button
          onClick={handleUpdate}
          className="flex items-center gap-1 px-3 py-1 bg-green-600 text-white rounded-md hover:bg-green-700 text-sm"
        >
          <Save size={16} /> Update
        </button>
        <button
          onClick={handleCancel}
          className="flex items-center gap-1 px-3 py-1 bg-gray-300 text-gray-800 rounded-md hover:bg-gray-400 text-sm"
        >
          <X size={16} /> Cancel
        </button>
      </div>
    </div>
  );
};

export default EditForm;
