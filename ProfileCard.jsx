import React, { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function ProfileCard() {
  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    role: "Patient",
  });
  const [isEditing, setIsEditing] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      const token = sessionStorage.getItem("auth-token");
      const savedEmail = sessionStorage.getItem("email") || "";
      const savedName = sessionStorage.getItem("name") || "";

      setUser((prev) => ({
        ...prev,
        name: savedName,
        email: savedEmail,
      }));

      if (!token) return;

      try {
        const res = await fetch(`${API_URL}/api/auth/user`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const data = await res.json();
          setUser({
            name: data.name || savedName,
            email: data.email || savedEmail,
            phone: data.phone || "",
            role: data.role || "Patient",
          });
        }
      } catch {
        // Keep sessionStorage fallback values if offline
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setError("");
    setStatusMessage("");

    const token = sessionStorage.getItem("auth-token");
    sessionStorage.setItem("name", user.name);
    sessionStorage.setItem("email", user.email);

    if (token) {
      try {
        const res = await fetch(`${API_URL}/api/auth/user`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(user),
        });
        if (!res.ok) {
          setError("Could not sync profile update with server.");
          return;
        }
      } catch {
        setError("Saved locally; server unreachable.");
      }
    }

    setStatusMessage("Profile updated successfully.");
    setIsEditing(false);
  };

  return (
    <div className="profile-card">
      <h2>User Profile</h2>
      {statusMessage && <p className="success">{statusMessage}</p>}
      {error && <p className="error">{error}</p>}

      {!isEditing ? (
        <div className="profile-details">
          <p><strong>Name:</strong> {user.name || "Not provided"}</p>
          <p><strong>Email:</strong> {user.email || "Not provided"}</p>
          <p><strong>Phone:</strong> {user.phone || "Not provided"}</p>
          <p><strong>Role:</strong> {user.role}</p>
          <button type="button" onClick={() => setIsEditing(true)}>
            Edit Profile
          </button>
        </div>
      ) : (
        <form onSubmit={handleSave} className="profile-edit-form">
          <label htmlFor="profile-name">Name</label>
          <input
            id="profile-name"
            name="name"
            type="text"
            value={user.name}
            onChange={handleChange}
            required
          />

          <label htmlFor="profile-email">Email</label>
          <input
            id="profile-email"
            name="email"
            type="email"
            value={user.email}
            onChange={handleChange}
            required
          />

          <label htmlFor="profile-phone">Phone</label>
          <input
            id="profile-phone"
            name="phone"
            type="tel"
            value={user.phone}
            onChange={handleChange}
          />

          <div className="profile-actions">
            <button type="submit">Save</button>
            <button type="button" onClick={() => setIsEditing(false)}>
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

export default ProfileCard;
