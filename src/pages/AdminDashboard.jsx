import { useEffect, useState } from "react";
import API from "../api/axios";

import Navbar from "../components/Navbar";
import AddMessForm from "../components/AddMessForm";
import MessCard from "../components/MessCard";

function AdminDashboard() {
  const [messes, setMesses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch All Messes
  const fetchMesses = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const response = await API.get("/admin/mess", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setMesses(response.data);
      setError("");
    } catch (error) {
      console.log(error.response?.data || error.message);
      setError("Failed to load messes.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMesses();
  }, []);

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100 p-8">
        <h1 className="text-3xl font-bold text-center mb-8">Admin Dashboard</h1>

        {/* Add Mess Form */}
        <div className="flex justify-center mb-10">
          <AddMessForm fetchMesses={fetchMesses} />
        </div>

        <h2 className="text-2xl font-semibold mb-6">Available Messes</h2>

        {/* Loading */}
        {loading && (
          <p className="text-center text-blue-600">Loading Messes...</p>
        )}

        {/* Error */}
        {error && <p className="text-center text-red-600">{error}</p>}

        {/* Empty */}
        {!loading && messes.length === 0 && (
          <p className="text-center text-gray-600">No Mess Available</p>
        )}

        {/* Mess List */}
        {!loading && messes.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {messes.map((mess) => (
              <MessCard key={mess.id} mess={mess} fetchMesses={fetchMesses} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default AdminDashboard;
