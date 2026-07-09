import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import Loader from "../components/Loader";

function MessList() {
  const navigate = useNavigate();

  const [messes, setMesses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // Search Filter
  const filteredMesses = messes.filter(
    (mess) =>
      mess.messName.toLowerCase().includes(search.toLowerCase()) ||
      mess.location.toLowerCase().includes(search.toLowerCase()),
  );

  // Fetch Messes
  const fetchMesses = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const response = await API.get("/users/messes", {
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

      <div className="min-h-screen bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Page Header */}

          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-5 mb-8">
            <div>
              <h1 className="text-4xl font-bold text-slate-800">
                Available Messes
              </h1>

              <p className="text-slate-500 mt-2">
                Browse all available messes according to your location and
                budget.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl px-6 py-4 shadow-sm">
              <p className="text-sm text-slate-500">Total Messes</p>

              <h2 className="text-3xl font-bold text-slate-800 mt-1">
                {filteredMesses.length}
              </h2>
            </div>
          </div>

          {/* Search */}

          <div className="mb-8">
            <SearchBar search={search} setSearch={setSearch} />
          </div>

          {loading ? (
            <Loader />
          ) : filteredMesses.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl py-20 text-center">
              <h2 className="text-2xl font-semibold text-slate-700">
                No Mess Found
              </h2>

              <p className="text-slate-500 mt-2">Try another search keyword.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredMesses.map((mess) => (
                <div
                  key={mess.id}
                  className="bg-white border border-slate-200 rounded-2xl shadow-sm hover:shadow-md transition duration-300"
                >
                  <div className="p-6">
                    {/* Mess Name */}
                    <div className="flex justify-between items-start">
                      <div>
                        <h2 className="text-xl font-semibold text-slate-800">
                          {mess.messName}
                        </h2>

                        <p className="text-sm text-slate-500 mt-1">
                          {mess.location}
                        </p>
                      </div>

                      <span className="text-sm font-medium bg-amber-100 text-amber-700 px-3 py-1 rounded-full">
                        ⭐ ⭐ {mess.rating || "N/A"}
                      </span>
                    </div>

                    {/* Divider */}
                    <div className="border-t border-slate-200 my-5"></div>

                    {/* Price */}
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">Monthly Fee</span>

                      <span className="text-2xl font-bold text-emerald-600">
                        ₹{Number(mess.price).toLocaleString("en-IN")}
                      </span>
                    </div>

                    {/* Status */}
                    <div className="flex justify-between items-center mt-4">
                      <span className="text-slate-500">Status</span>

                      <span className="text-sm font-medium text-emerald-600">
                        Available
                      </span>
                    </div>
                    <div className="mt-4">
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                        🍛 Hygienic Food
                      </span>
                    </div>

                    {/* Button */}
                    <button
                      onClick={() => navigate(`/messes/${mess.id}`)}
                      className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium transition duration-300"
                    >
                      View Details
                    </button>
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

export default MessList;
