import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import { AuthContext } from "../context/AuthContext";

function TodayMenu() {
  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);

  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
  });

  const fetchTodayMenu = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const response = await API.get("/mess/today", {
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
    fetchTodayMenu();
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
                  🍽 Today's Menu
                </h1>

                <p className="text-gray-500 mt-2">
                  Fresh meals prepared for today.
                </p>

                <p className="text-sm text-gray-400 mt-2">
                  Total Menus : {menu.length}
                </p>
              </div>

              <div className="flex flex-wrap gap-4 items-center">
                <div className="bg-blue-600 text-white px-6 py-4 rounded-xl shadow text-center">
                  <p className="text-sm">Today</p>

                  <h2 className="text-2xl font-bold">{today}</h2>
                </div>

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
              <div className="text-6xl mb-4">🍽</div>

              <h2 className="text-3xl font-bold text-gray-700">
                No Menu Available Today
              </h2>

              <p className="text-gray-500 mt-3">Please check again later.</p>

              <button
                onClick={fetchTodayMenu}
                className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"
              >
                Refresh
              </button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {menu.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl shadow-sm border overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  {/* Card Header */}

                  <div className="bg-blue-600 text-white p-5">
                    <h2 className="text-xl font-bold">
                      {item.Mess?.messName || "Mess"}
                    </h2>

                    <p className="text-blue-100 text-sm mt-1">{item.day}</p>
                  </div>

                  {/* Card Body */}

                  <div className="p-6 space-y-5">
                    <div className="border-b pb-4">
                      <p className="text-sm text-gray-500 mb-2">🌅 Breakfast</p>

                      <h3 className="font-semibold text-gray-800">
                        {item.breakfast || "Not Available"}
                      </h3>
                    </div>

                    <div className="border-b pb-4">
                      <p className="text-sm text-gray-500 mb-2">☀️ Lunch</p>

                      <h3 className="font-semibold text-gray-800">
                        {item.lunch || "Not Available"}
                      </h3>
                    </div>

                    <div>
                      <p className="text-sm text-gray-500 mb-2">🌙 Dinner</p>

                      <h3 className="font-semibold text-gray-800">
                        {item.dinner || "Not Available"}
                      </h3>
                    </div>
                  </div>

                  <div className="bg-slate-50 border-t px-6 py-3 text-sm text-gray-500">
                    Updated Today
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

export default TodayMenu;
