import { useState } from "react";
import API from "../api/axios";
import EditMessModal from "./EditMessModal";
import { toast } from "react-toastify";

function MessCard({ mess, fetchMesses }) {
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleDelete = async () => {
    const confirmDelete = window.confirm(`Delete "${mess.messName}"?`);

    if (!confirmDelete) return;

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      await API.delete(`/admin/mess/${mess.id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("Mess deleted successfully!");

      fetchMesses();
    } catch (error) {
      toast.error(error.response?.data?.message || "Delete Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="bg-white rounded-2xl border border-gray-200 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
        {/* Top */}
        <div className="border-b px-6 py-5 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-gray-800">{mess.messName}</h2>

            <p className="text-sm text-gray-500 mt-1">🍽 Mess Management</p>
          </div>

          <div className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full font-semibold text-sm">
            ⭐ {mess.rating}
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          <div className="flex justify-between items-center">
            <span className="text-gray-500 font-medium">📍 Location</span>

            <span className="text-gray-800 font-semibold">{mess.location}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-gray-500 font-medium">💰 Monthly Price</span>

            <span className="text-blue-600 font-bold text-lg">
              ₹{mess.price}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-gray-500 font-medium">Status</span>

            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
              Available
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 border-t px-6 py-4 flex gap-3">
          <button
            onClick={() => setIsOpen(true)}
            className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium transition"
          >
            ✏ Edit
          </button>

          <button
            onClick={handleDelete}
            disabled={loading}
            className="flex-1 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white font-medium transition disabled:bg-gray-400"
          >
            {loading ? "Deleting..." : "🗑 Delete"}
          </button>
        </div>
      </div>

      <EditMessModal
        mess={mess}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        fetchMesses={fetchMesses}
      />
    </>
  );
}

export default MessCard;
