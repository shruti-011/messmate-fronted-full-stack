import { useEffect, useState } from "react";
import API from "../api/axios";

function MessList() {
  const [messes, setMesses] = useState([]);

  useEffect(() => {
    fetchMesses();
  }, []);

  const fetchMesses = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.get("/user/messes", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setMesses(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold text-center mb-8">Available Messes</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {messes.map((mess) => (
          <div key={mess.id} className="bg-white rounded-lg shadow-md p-5">
            <h2 className="text-2xl font-bold">{mess.messName}</h2>

            <p className="mt-2">📍 {mess.location}</p>

            <p>💰 ₹{mess.price}</p>

            <p>⭐ {mess.rating}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MessList;
