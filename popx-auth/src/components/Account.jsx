import { useEffect, useState } from "react";

export default function Account() {
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);

  const [user, setUser] = useState({
    name: "",
    email: "",
    bio: "",
    image: "",
  });

  // 1️⃣ Simulate API call (Dynamic data)
  useEffect(() => {
    setTimeout(() => {
      setUser({
        name: "Marry Doe",
        email: "marry@gmail.com",
        bio: "Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr.",
        image: "https://randomuser.me/api/portraits/women/44.jpg",
      });
      setLoading(false);
    }, 1500);
  }, []);

  // 2️⃣ Handle input changes
  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  // Save profile
  const handleSave = () => {
    setIsEditing(false);
    alert("Profile updated successfully!");
  };

  // 4️⃣ Account actions
  const handleLogout = () => {
    alert("Logged out");
  };

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete your account?")) {
      alert("Account deleted");
    }
  };

  // 5️⃣ Loading state
  if (loading) {
    return <p>Loading account details...</p>;
  }

  return (
    <div className="container">
      <h2>Account Settings</h2>

      <div className="profile">
        <img src={user.image} alt="User profile" />

        <div>
          {isEditing ? (
            <>
              <input
                name="name"
                value={user.name}
                onChange={handleChange}
              />
              <input
                name="email"
                value={user.email}
                onChange={handleChange}
              />
            </>
          ) : (
            <>
              <h4>{user.name}</h4>
              <p>{user.email}</p>
            </>
          )}
        </div>
      </div>

      {isEditing ? (
        <textarea
          name="bio"
          value={user.bio}
          onChange={handleChange}
        />
      ) : (
        <p className="description">{user.bio}</p>
      )}

      {/* Buttons */}
      <div className="actions">
        {isEditing ? (
          <button onClick={handleSave}>Save</button>
        ) : (
          <button onClick={() => setIsEditing(true)}>Edit Profile</button>
        )}

        <button onClick={handleLogout}>Logout</button>
        <button onClick={handleDelete}>Delete Account</button>
      </div>
    </div>
  );
}
