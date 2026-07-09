import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext";

function UserProfile() {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.get("/users/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setFormData({
        name: response.data.user.name,
        email: response.data.user.email,
        role: response.data.user.role,
      });
    } catch (error) {
      console.log(error.response?.data || error.message);
      toast.error("Unable to load profile.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      return toast.error("Name is required.");
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email)) {
      return toast.error("Enter a valid email.");
    }

    try {
      setSaving(true);

      const token = localStorage.getItem("token");

      await API.put("/users/profile", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      toast.success("Profile updated successfully.");
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <Loader />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-slate-100 py-10 px-4">
        <div className="max-w-5xl mx-auto">
          {/* Header */}

          <div className="bg-white rounded-3xl shadow-lg p-8 mb-8">
            <div className="flex flex-col md:flex-row items-center gap-8">
              {/* Avatar */}

              <div className="flex flex-col items-center">
                <div className="w-28 h-28 rounded-full bg-blue-600 text-white flex items-center justify-center text-5xl font-bold shadow-lg">
                  {formData.name.charAt(0).toUpperCase()}
                </div>

                <h2 className="text-2xl font-bold mt-4">{formData.name}</h2>

                <p className="text-gray-500">{formData.email}</p>

                <span className="mt-3 bg-blue-100 text-blue-700 px-5 py-1 rounded-full capitalize font-semibold">
                  {formData.role}
                </span>
              </div>

              {/* Welcome */}

              <div className="flex-1">
                <h1 className="text-4xl font-bold text-gray-800">My Profile</h1>

                <p className="text-gray-500 mt-3">
                  Manage your account information and keep your profile updated.
                </p>
              </div>
            </div>
          </div>

          {/* Main Content */}

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left */}

            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold mb-5">Account Information</h2>

              <div className="space-y-5">
                <div>
                  <p className="text-gray-500 text-sm">Full Name</p>

                  <h3 className="font-semibold text-lg">{formData.name}</h3>
                </div>

                <div>
                  <p className="text-gray-500 text-sm">Email</p>

                  <h3 className="font-semibold">{formData.email}</h3>
                </div>

                <div>
                  <p className="text-gray-500 text-sm">Role</p>

                  <span className="inline-block mt-2 bg-green-100 text-green-700 px-4 py-1 rounded-full capitalize">
                    {formData.role}
                  </span>
                </div>

                <div>
                  <p className="text-gray-500 text-sm">Status</p>

                  <span className="inline-block mt-2 bg-green-100 text-green-700 px-4 py-1 rounded-full">
                    Active
                  </span>
                </div>
              </div>
            </div>

            {/* Right */}

            <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-2xl font-bold mb-6">Edit Profile</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block mb-2 font-medium">Full Name</label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block mb-2 font-medium">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block mb-2 font-medium">Role</label>

                  <input
                    type="text"
                    value={formData.role}
                    disabled
                    className="w-full bg-gray-100 border rounded-xl px-4 py-3 cursor-not-allowed capitalize"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="border border-gray-300 hover:bg-gray-100 py-3 rounded-xl font-semibold transition"
                  >
                    ← Back
                  </button>

                  <button
                    type="submit"
                    disabled={saving}
                    className={`py-3 rounded-xl text-white font-semibold transition ${
                      saving
                        ? "bg-blue-400 cursor-not-allowed"
                        : "bg-blue-600 hover:bg-blue-700"
                    }`}
                  >
                    {saving ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default UserProfile;
