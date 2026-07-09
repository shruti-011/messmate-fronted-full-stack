import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext";

function UserDashboard() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState(null);
  const [todayMenu, setTodayMenu] = useState(null);

  const [loading, setLoading] = useState(true);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };
  const fetchDashboard = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.get("/users/dashboard", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setDashboard(response.data);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  const fetchTodayMenu = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.get("/mess/today", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setTodayMenu(response.data[0]);
    } catch (error) {
      console.log(error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
    fetchTodayMenu();
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-100 px-4 md:px-6 py-8">
        <div className="max-w-7xl mx-auto">
          {" "}
          {/* Welcome Section */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-3xl shadow-lg p-8 mb-8">
            <h1 className="text-3xl md:text-4xl font-bold">
              Welcome, {user?.name} 👋
            </h1>

            <p className="mt-3 text-blue-100 text-lg">
              Explore the best mess according to your requirement.
            </p>
          </div>
          {/* Today's Menu */}
          <div className="bg-white rounded-3xl shadow-sm border p-6 mb-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-slate-800">
                🍽 Today's Menu
              </h2>

              <span className="text-sm bg-green-100 text-green-700 px-4 py-1 rounded-full">
                Fresh Meals
              </span>
            </div>

            {todayMenu ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Breakfast */}

                <div className="rounded-2xl border border-orange-200 bg-orange-50 p-5 hover:shadow-lg transition">
                  <div className="text-4xl mb-3">🌅</div>

                  <h3 className="text-xl font-bold text-orange-700 mb-2">
                    Breakfast
                  </h3>

                  <p className="text-gray-700">{todayMenu.breakfast}</p>
                </div>

                {/* Lunch */}

                <div className="rounded-2xl border border-green-200 bg-green-50 p-5 hover:shadow-lg transition">
                  <div className="text-4xl mb-3">☀️</div>

                  <h3 className="text-xl font-bold text-green-700 mb-2">
                    Lunch
                  </h3>

                  <p className="text-gray-700">{todayMenu.lunch}</p>
                </div>

                {/* Dinner */}

                <div className="rounded-2xl border border-purple-200 bg-purple-50 p-5 hover:shadow-lg transition">
                  <div className="text-4xl mb-3">🌙</div>

                  <h3 className="text-xl font-bold text-purple-700 mb-2">
                    Dinner
                  </h3>

                  <p className="text-gray-700">{todayMenu.dinner}</p>
                </div>
              </div>
            ) : (
              <div className="text-center py-10">
                <h3 className="text-xl font-semibold text-gray-600">
                  Today's Menu Not Available
                </h3>

                <p className="text-gray-500 mt-2">Please check again later.</p>
              </div>
            )}
          </div>
          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* Available Messes */}

            <div className="bg-white rounded-3xl shadow-sm border p-6 hover:shadow-lg transition">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">Available Messes</p>

                  <h2 className="text-4xl font-bold text-blue-600 mt-3">
                    {dashboard?.totalMesses ?? 0}
                  </h2>
                </div>

                <div className="text-5xl">🏢</div>
              </div>
            </div>

            {/* Top Rated Mess */}

            <div className="bg-white rounded-3xl shadow-sm border p-6 hover:shadow-lg transition">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">Top Rated Mess</p>

                  <h2 className="text-xl font-bold text-slate-800 mt-3">
                    {dashboard?.topMess?.messName || "N/A"}
                  </h2>

                  <p className="text-yellow-500 font-semibold mt-2">
                    ⭐ {dashboard?.topMess?.rating || 0}
                  </p>
                </div>

                <div className="text-5xl">⭐</div>
              </div>
            </div>

            {/* Budget Friendly */}

            <div className="bg-white rounded-3xl shadow-sm border p-6 hover:shadow-lg transition">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm">Budget Friendly</p>

                  <h2 className="text-xl font-bold text-slate-800 mt-3">
                    {dashboard?.budgetMess?.messName || "N/A"}
                  </h2>

                  <p className="text-green-600 font-bold mt-2">
                    ₹{dashboard?.budgetMess?.price || 0}
                  </p>
                </div>

                <div className="text-5xl">💰</div>
              </div>
            </div>
          </div>{" "}
          {/* Recommended Messes */}
          <div className="bg-white rounded-3xl border shadow-sm p-8 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
                🏠 Recommended Messes
              </h2>

              <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm">
                {dashboard?.recommendedMesses?.length || 0} Messes
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {(dashboard?.recommendedMesses || []).map((mess) => (
                <div
                  key={mess.id}
                  className="bg-gradient-to-br from-white to-slate-50 border rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex justify-between items-start">
                    <h3 className="text-2xl font-bold text-slate-800">
                      {mess.messName}
                    </h3>

                    <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-semibold">
                      ⭐ {mess.rating}
                    </span>
                  </div>

                  <p className="text-gray-500 mt-4">📍 {mess.location}</p>

                  <p className="text-green-600 text-2xl font-bold mt-4">
                    ₹{mess.price}
                    <span className="text-sm text-gray-500 font-normal">
                      {" "}
                      / month
                    </span>
                  </p>

                  <button
                    onClick={() => navigate(`/messes/${mess.id}`)}
                    className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
                  >
                    View Details →
                  </button>
                </div>
              ))}
            </div>
          </div>{" "}
          {/* Recently Added Messes */}
          <div className="bg-white rounded-3xl border shadow-sm p-8">
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-800">
                🆕 Recently Added Messes
              </h2>

              <button
                onClick={() => navigate("/weekly-menu")}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition"
              >
                📅 Weekly Menu
              </button>
            </div>

            <div className="space-y-4">
              {(dashboard?.recentMesses || []).map((mess) => (
                <div
                  key={mess.id}
                  className="flex flex-col md:flex-row md:justify-between md:items-center border rounded-2xl p-5 hover:bg-slate-50 transition"
                >
                  <div>
                    <h3 className="text-xl font-bold text-slate-800">
                      {mess.messName}
                    </h3>

                    <p className="text-gray-500 mt-1">📍 {mess.location}</p>
                  </div>

                  <div className="mt-4 md:mt-0 text-right">
                    <p className="text-green-600 text-xl font-bold">
                      ₹{mess.price}
                    </p>

                    <button
                      onClick={() => navigate(`/messes/${mess.id}`)}
                      className="mt-3 bg-slate-800 hover:bg-black text-white px-5 py-2 rounded-lg transition"
                    >
                      View
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default UserDashboard;
