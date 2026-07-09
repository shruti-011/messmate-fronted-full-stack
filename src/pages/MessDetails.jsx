import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";

import Navbar from "../components/Navbar";
import Loader from "../components/Loader";

function MessDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [mess, setMess] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMess();
  }, []);

  const fetchMess = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.get(`/users/messes/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setMess(response.data);
    } catch (error) {
      console.log(error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-100 py-10 px-4">
        {loading ? (
          <Loader />
        ) : !mess ? (
          <div className="flex justify-center items-center h-[70vh]">
            <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
              <h2 className="text-2xl font-bold text-red-600">
                Mess Not Found
              </h2>

              <button
                onClick={() => navigate(-1)}
                className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl"
              >
                Go Back
              </button>
            </div>
          </div>
        ) : (
          <div className="max-w-5xl mx-auto">
            {/* Header */}

            <div className="bg-white rounded-2xl shadow-md border border-gray-200 p-8 mb-8">
              <div className="flex justify-between items-center">
                <div>
                  <h1 className="text-3xl font-bold text-gray-800">
                    {mess.messName}
                  </h1>

                  <p className="text-gray-500 mt-2">
                    Complete information about this mess.
                  </p>
                </div>

                <div className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full font-semibold">
                  ⭐ {mess.rating}
                </div>
              </div>
            </div>

            {/* Information */}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-sm border p-6">
                <p className="text-gray-500 text-sm">📍 Location</p>

                <h2 className="text-xl font-semibold text-gray-800 mt-2">
                  {mess.location}
                </h2>
              </div>

              <div className="bg-white rounded-xl shadow-sm border p-6">
                <p className="text-gray-500 text-sm">💰 Monthly Price</p>

                <h2 className="text-xl font-bold text-blue-600 mt-2">
                  ₹ {mess.price}
                </h2>
              </div>

              <div className="bg-white rounded-xl shadow-sm border p-6">
                <p className="text-gray-500 text-sm">⭐ Rating</p>

                <h2 className="text-xl font-semibold text-gray-800 mt-2">
                  {mess.rating} / 5
                </h2>
              </div>

              <div className="bg-white rounded-xl shadow-sm border p-6">
                <p className="text-gray-500 text-sm">Status</p>

                <span className="inline-block mt-2 bg-green-100 text-green-700 px-3 py-1 rounded-full font-medium">
                  Available
                </span>
              </div>
            </div>

            {/* About */}

            <div className="bg-white rounded-2xl shadow-md border border-gray-200 mt-8 p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                About Mess
              </h2>

              <p className="text-gray-600 leading-8">
                This mess provides fresh, hygienic and affordable meals for
                students. It offers a comfortable dining environment with
                quality food at a reasonable monthly price.
              </p>
            </div>

            {/* Buttons */}

            <div className="flex justify-end mt-8">
              <button
                onClick={() => navigate(-1)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-medium transition"
              >
                ← Back to Mess List
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default MessDetails;
