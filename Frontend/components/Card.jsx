import React, { useState } from 'react';
import { Edit, Trash2, UserCircle2 } from 'lucide-react';
import EditForm from './EditForm';

const Card = ({ Blood, fetchRecords, searchtext }) => {
  const [editId, setEditId] = useState(null); // ID of donor being edited

  const handleDelete = async (id) => {
    try {
      const confirm = window.confirm('Are you sure you want to delete this card?');
      if (!confirm) return;
      await fetch(`http://localhost:4000/blood/${id}`, { method: 'DELETE' });
      fetchRecords();
    } catch (error) {
      console.error('Delete Error:', error);
    }
  };

  const filteredBlood = Blood.filter((donor) =>
    donor.blood_group.toLowerCase().includes(searchtext.toLowerCase().trim())
  );

  return (
    <div className="flex flex-wrap justify-center gap-6 px-4 py-6 bg-gray-100">
      {filteredBlood.length === 0 ? (
        <p className="text-gray-500 text-lg">No donors found.</p>
      ) : (
        filteredBlood.map((donor) => (
          <div
            key={donor._id}
            className="relative bg-white border border-red-300 rounded-xl shadow-md w-full max-w-sm p-6 hover:shadow-lg transition-all"
          >
            {/* Avatar + Name */}
            <div className="mb-4 flex items-center justify-center gap-3">
              <div className="p-1 rounded-full shadow-sm">
                <UserCircle2 className="w-10 h-10 text-red-600" />
              </div>
              <div className="text-left">
                <p className="text-lg font-semibold text-gray-800">{donor.name || 'No Name Provided'}</p>
                <p className="text-sm font-medium text-red-600">{donor.blood_group}</p>
              </div>
            </div>

            {/* Show edit form if editing */}
            {editId === donor._id ? (
              <EditForm donor={donor} setEditId={setEditId} fetchRecords={fetchRecords} />
            ) : (
              <div className="text-sm space-y-1 leading-relaxed mb-4">
                <p><span className="font-medium">Age:</span> {donor.age}</p>
                <p><span className="font-medium">Location:</span> {donor.location}</p>
                <p><span className="font-medium">Phone:</span> {donor.phone}</p>
              </div>
            )}

            {editId !== donor._id && (
              <div className="mt-4 flex justify-center gap-4 border-t pt-3">
                <button
                  onClick={() => setEditId(donor._id)}
                  className="flex items-center gap-1 px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm"
                >
                  <Edit size={16} /> Edit
                </button>
                <button
                  onClick={() => handleDelete(donor._id)}
                  className="flex items-center gap-1 px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-700 text-sm"
                >
                  <Trash2 size={16} /> Delete
                </button>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default Card;
