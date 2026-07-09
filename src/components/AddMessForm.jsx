import { useState } from "react";
import API from "../api/axios";
import { toast } from "react-toastify";

function AddMessForm({ fetchMesses }) {
  const [formData, setFormData] = useState({
    messName: "",
    location: "",
    price: "",
    rating: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      await API.post("/admin/mess", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("Mess Added Successfully!");

      setFormData({
        messName: "",
        location: "",
        price: "",
        rating: "",
      });

      // Refresh list
      if (fetchMesses) {
        fetchMesses();
      }
    } catch (error) {
      console.log(error.response?.data || error.message);
      toast.error(error.response?.data?.message || "Failed to add mess.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Add New Mess</h2>

      <p className="text-gray-500 mb-6">
        Fill in the details below to create a new mess.
      </p>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-5"
      >
        {/* Mess Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Mess Name
          </label>

          <input
            type="text"
            name="messName"
            placeholder="Enter mess name"
            value={formData.messName}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Location
          </label>

          <input
            type="text"
            name="location"
            placeholder="Enter location"
            value={formData.location}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />
        </div>

        {/* Price */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Monthly Price (₹)
          </label>

          <input
            type="number"
            name="price"
            placeholder="Enter price"
            value={formData.price}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />
        </div>

        {/* Rating */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Rating
          </label>

          <input
            type="number"
            step="0.1"
            min="1"
            max="5"
            name="rating"
            placeholder="1 - 5"
            value={formData.rating}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />
        </div>

        {/* Button */}
        <div className="md:col-span-2">
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-300 disabled:bg-gray-400"
          >
            {loading ? "Adding..." : "+ Add Mess"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddMessForm;
