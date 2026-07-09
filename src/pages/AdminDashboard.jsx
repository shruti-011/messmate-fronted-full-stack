import { useEffect, useState } from "react";
import API from "../api/axios";

import Navbar from "../components/Navbar";
import DashboardStats from "../components/DashboardStats";
import SearchBar from "../components/SearchBar";
import AddMessForm from "../components/AddMessForm";
import MessCard from "../components/MessCard";
import Loader from "../components/Loader";

function AdminDashboard() {
  const [messes, setMesses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const filteredMesses = messes.filter(
    (mess) =>
      mess.messName.toLowerCase().includes(search.toLowerCase()) ||
      mess.location.toLowerCase().includes(search.toLowerCase()),
  );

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
    } catch (error) {
      console.log(error.response?.data || error.message);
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

      <div className="min-h-screen bg-slate-100">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Header */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 mb-8">
            <div className="flex flex-col lg:flex-row justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold text-gray-800">
                  Admin Dashboard
                </h1>

                <p className="text-gray-500 mt-2">
                  Manage messes, users and monitor the complete system.
                </p>
              </div>

              <div className="mt-5 lg:mt-0 bg-blue-600 text-white rounded-xl px-6 py-4 text-center shadow">
                <p className="text-sm">Total Messes</p>

                <h2 className="text-3xl font-bold">{filteredMesses.length}</h2>
              </div>
            </div>
          </div>
          {/* Dashboard Statistics */}
          <DashboardStats totalMesses={messes.length} /> {/* Main Content */}
          <div className="grid lg:grid-cols-3 gap-6 mt-8">
            {/* Left Section */}
            <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-200">
              {/* Top Bar */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-6 border-b border-gray-200">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    Manage Messes
                  </h2>

                  <p className="text-gray-500 text-sm mt-1">
                    Search, edit or remove available messes.
                  </p>
                </div>

                <div className="bg-slate-100 text-slate-700 px-4 py-2 rounded-lg font-semibold">
                  {filteredMesses.length} Results
                </div>
              </div>

              {/* Search */}
              <div className="p-6 border-b border-gray-200">
                <SearchBar search={search} setSearch={setSearch} />
              </div>

              {/* Mess Cards */}
              <div className="p-6">
                {loading ? (
                  <Loader />
                ) : filteredMesses.length === 0 ? (
                  <div className="text-center py-20">
                    <div className="text-6xl mb-4">🍽️</div>

                    <h3 className="text-2xl font-semibold text-gray-700">
                      No Mess Found
                    </h3>

                    <p className="text-gray-500 mt-2">
                      Try another search or add a new mess.
                    </p>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-2 gap-5">
                    {filteredMesses.map((mess) => (
                      <MessCard
                        key={mess.id}
                        mess={mess}
                        fetchMesses={fetchMesses}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Right Section */}
            <div>
              <div className="sticky top-24">
                <AddMessForm fetchMesses={fetchMesses} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default AdminDashboard;
