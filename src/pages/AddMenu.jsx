import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import { toast } from "react-toastify";

function AddMenu() {
  const [messes, setMesses] = useState([]);
  const [saving, setSaving] = useState(false);

  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  const [formData, setFormData] = useState({
    messId: "",
    day: "",
    breakfast: "",
    lunch: "",
    dinner: "",
  });

  useEffect(() => {
    fetchMesses();
  }, []);

  const fetchMesses = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.get("/admin/mess", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setMesses(response.data);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const resetForm = () => {
    setFormData({
      messId: "",
      day: "",
      breakfast: "",
      lunch: "",
      dinner: "",
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const token = localStorage.getItem("token");

      await API.post("/mess", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("Menu Added Successfully");

      resetForm();
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-100 py-10 px-4">
        <div className="max-w-5xl mx-auto">
          {/* Header */}

          <div className="bg-white rounded-2xl shadow-md p-6 mb-8 flex flex-col md:flex-row justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-slate-800">
                🍽 Add Weekly Menu
              </h1>

              <p className="text-gray-500 mt-2">
                Create and manage weekly meals for every mess.
              </p>
            </div>

            <div className="mt-5 md:mt-0 bg-blue-600 text-white rounded-xl px-6 py-4 text-center shadow">
              <p className="text-sm">Total Messes</p>

              <h2 className="text-3xl font-bold">{messes.length}</h2>
            </div>
          </div>

          {/* Form */}

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <form onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-6">
                {/* Mess */}

                <div>
                  <label className="block mb-2 font-semibold">
                    🏠 Select Mess
                  </label>

                  <select
                    name="messId"
                    value={formData.messId}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select Mess</option>

                    {messes.map((mess) => (
                      <option key={mess.id} value={mess.id}>
                        {mess.messName}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Day */}

                <div>
                  <label className="block mb-2 font-semibold">
                    📅 Select Day
                  </label>

                  <select
                    name="day"
                    value={formData.day}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select Day</option>

                    {days.map((day) => (
                      <option key={day} value={day}>
                        {day}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Breakfast */}

                <div>
                  <label className="block mb-2 font-semibold">
                    🍳 Breakfast
                  </label>

                  <input
                    type="text"
                    name="breakfast"
                    value={formData.breakfast}
                    onChange={handleChange}
                    placeholder="Poha, Tea..."
                    required
                    className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Lunch */}

                <div>
                  <label className="block mb-2 font-semibold">🍛 Lunch</label>

                  <input
                    type="text"
                    name="lunch"
                    value={formData.lunch}
                    onChange={handleChange}
                    placeholder="Rice, Dal..."
                    required
                    className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Dinner */}

                <div className="md:col-span-2">
                  <label className="block mb-2 font-semibold">🍽 Dinner</label>

                  <input
                    type="text"
                    name="dinner"
                    value={formData.dinner}
                    onChange={handleChange}
                    placeholder="Roti, Paneer..."
                    required
                    className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              {/* Buttons */}

              <div className="grid md:grid-cols-2 gap-4 mt-8">
                <button
                  type="submit"
                  disabled={saving}
                  className={`py-3 rounded-xl font-semibold text-white transition ${
                    saving
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-blue-600 hover:bg-blue-700"
                  }`}
                >
                  {saving ? "Saving..." : "💾 Save Menu"}
                </button>

                <button
                  type="button"
                  onClick={resetForm}
                  className="py-3 rounded-xl font-semibold bg-gray-300 hover:bg-gray-400 transition"
                >
                  🔄 Reset
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default AddMenu;
