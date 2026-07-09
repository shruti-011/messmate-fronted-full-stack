import { useState, useEffect } from "react";
import API from "../api/axios";
import { toast } from "react-toastify";

function EditMessModal({ mess, isOpen, onClose, fetchMesses }) {
  const [formData, setFormData] = useState({
    messName: "",
    location: "",
    price: "",
    rating: "",
  });

  useEffect(() => {
    if (mess) {
      setFormData({
        messName: mess.messName,
        location: mess.location,
        price: mess.price,
        rating: mess.rating,
      });
    }
  }, [mess]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await API.put(`/admin/mess/${mess.id}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("Mess updated successfully!");

      fetchMesses();
      onClose();
    } catch (error) {
      console.log(error.response?.data || error.message);

      toast.error(error.response?.data?.message || "Failed to update mess.");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-5">Edit Mess</h2>

        <form onSubmit={handleUpdate}>
          <input
            type="text"
            name="messName"
            value={formData.messName}
            onChange={handleChange}
            className="border p-3 rounded w-full mb-3"
            placeholder="Mess Name"
            required
          />

          <input
            type="text"
            name="location"
            value={formData.location}
            onChange={handleChange}
            className="border p-3 rounded w-full mb-3"
            placeholder="Location"
            required
          />

          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            className="border p-3 rounded w-full mb-3"
            placeholder="Price"
            required
          />

          <input
            type="number"
            step="0.1"
            name="rating"
            value={formData.rating}
            onChange={handleChange}
            className="border p-3 rounded w-full mb-5"
            placeholder="Rating"
            required
          />

          <div className="flex gap-3">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded w-full"
            >
              Update
            </button>

            <button
              type="button"
              onClick={onClose}
              className="bg-gray-500 hover:bg-gray-600 text-white px-5 py-2 rounded w-full"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditMessModal;
