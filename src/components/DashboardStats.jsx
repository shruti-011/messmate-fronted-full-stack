import { useEffect, useState } from "react";
import API from "../api/axios";

function DashboardStats() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalMesses: 0,
    todayMenu: 0,
    averageRating: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.get("/admin/stats", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setStats(response.data);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  const cards = [
    {
      title: "Total Users",
      value: stats.totalUsers,
      icon: "👥",
      bg: "bg-blue-100",
      text: "text-blue-600",
    },
    {
      title: "Total Messes",
      value: stats.totalMesses,
      icon: "🍽️",
      bg: "bg-green-100",
      text: "text-green-600",
    },
    {
      title: "Today's Menu",
      value: stats.todayMenu,
      icon: "📅",
      bg: "bg-yellow-100",
      text: "text-yellow-600",
    },
    {
      title: "Average Rating",
      value: stats.averageRating,
      icon: "⭐",
      bg: "bg-purple-100",
      text: "text-purple-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
      {cards.map((card, index) => (
        <div
          key={index}
          className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">{card.title}</p>

              <h2 className="text-3xl font-bold text-gray-800 mt-2">
                {card.value}
              </h2>
            </div>

            <div
              className={`w-14 h-14 rounded-full flex items-center justify-center text-2xl ${card.bg}`}
            >
              <span className={card.text}>{card.icon}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default DashboardStats;
