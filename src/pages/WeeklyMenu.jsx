import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext";

function WeeklyMenu() {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);

  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const fetchWeeklyMenu = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const response = await API.get("/mess/week", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setMenu(response.data);
    } catch (error) {
      console.log(error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeeklyMenu();
  }, []);

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-100 py-8 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Header */}

          <div className="bg-white rounded-2xl shadow-sm border p-8 mb-8">
            <div className="flex flex-col lg:flex-row justify-between items-center gap-5">
              <div>
                <h1 className="text-3xl font-bold text-gray-800">
                  📅 Weekly Menu
                </h1>

                <p className="text-gray-500 mt-2">
                  View the complete weekly meal schedule.
                </p>

                <p className="text-sm text-gray-400 mt-2">
                  Total Menus : {menu.length}
                </p>
              </div>

              <div className="flex gap-4 flex-wrap">
                <button
                  onClick={fetchWeeklyMenu}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl"
                >
                  🔄 Refresh
                </button>

                {user?.role === "admin" && (
                  <button
                    onClick={() => navigate("/admin/add-menu")}
                    className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-xl"
                  >
                    + Add Menu
                  </button>
                )}
              </div>
            </div>
          </div>

          {loading ? (
            <Loader />
          ) : menu.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-sm border py-20 text-center">
              <div className="text-6xl mb-4">📅</div>

              <h2 className="text-3xl font-bold text-gray-700">
                No Weekly Menu Available
              </h2>

              <p className="text-gray-500 mt-3">
                Weekly menu has not been added yet.
              </p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {menu.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border shadow-sm overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  {/* Header */}

                  <div className="bg-blue-600 text-white p-5">
                    <h2 className="text-2xl font-bold">{item.day}</h2>

                    <p className="text-blue-100 text-sm mt-1">
                      {item.Mess?.messName || "Mess"}
                    </p>
                  </div>

                  {/* Menu */}

                  <div className="p-6 space-y-5">
                    <div className="border-b pb-4">
                      <p className="text-gray-500 text-sm mb-2">🌅 Breakfast</p>

                      <h3 className="font-semibold text-gray-800">
                        {item.breakfast || "Not Available"}
                      </h3>
                    </div>

                    <div className="border-b pb-4">
                      <p className="text-gray-500 text-sm mb-2">☀️ Lunch</p>

                      <h3 className="font-semibold text-gray-800">
                        {item.lunch || "Not Available"}
                      </h3>
                    </div>

                    <div>
                      <p className="text-gray-500 text-sm mb-2">🌙 Dinner</p>

                      <h3 className="font-semibold text-gray-800">
                        {item.dinner || "Not Available"}
                      </h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default WeeklyMenu;
