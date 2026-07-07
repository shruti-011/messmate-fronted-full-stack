import { useState } from "react";
import API from "../api/axios";

function AddMessForm() {
  const [formData, setFormData] = useState({
    messName: "",
    location: "",
    price: "",
    rating: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const response = await API.post("/admin/mess", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log(response.data);

      alert("Mess Added Successfully!");

      setFormData({
        messName: "",
        location: "",
        price: "",
        rating: "",
      });
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-md">
      <h2 className="text-2xl font-bold mb-4">Add New Mess</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="messName"
          placeholder="Mess Name"
          value={formData.messName}
          onChange={handleChange}
          className="border p-3 rounded w-full mb-3"
        />

        <input
          type="text"
          name="location"
          placeholder="Location"
          value={formData.location}
          onChange={handleChange}
          className="border p-3 rounded w-full mb-3"
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          className="border p-3 rounded w-full mb-3"
        />

        <input
          type="number"
          step="0.1"
          name="rating"
          placeholder="Rating"
          value={formData.rating}
          onChange={handleChange}
          className="border p-3 rounded w-full mb-3"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white w-full p-3 rounded"
        >
          Add Mess
        </button>
      </form>
    </div>
  );
}

export default AddMessForm;
