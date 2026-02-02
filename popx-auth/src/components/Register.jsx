import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "yes",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newErrors = {};

    if (!form.name) newErrors.name = "Name is required";
    if (!form.phone) newErrors.phone = "Phone number is required";
    if (!form.email) newErrors.email = "Email is required";
    if (!form.password) newErrors.password = "Password is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      navigate("/account");
    }
  };

  return (
    <div className="container">
      <h1>Create your PopX account</h1>

      <label>Full Name*</label>
      <input name="name" value={form.name} onChange={handleChange} />
      {errors.name && <span className="error">{errors.name}</span>}

      <label>Phone number*</label>
      <input name="phone" value={form.phone} onChange={handleChange} />
      {errors.phone && <span className="error">{errors.phone}</span>}

      <label>Email address*</label>
      <input name="email" value={form.email} onChange={handleChange} />
      {errors.email && <span className="error">{errors.email}</span>}

      <label>Password*</label>
      <input
        type="password"
        name="password"
        value={form.password}
        onChange={handleChange}
      />
      {errors.password && <span className="error">{errors.password}</span>}

      <label>Company name</label>
      <input name="company" value={form.company} onChange={handleChange} />

      <p className="radio-title">Are you an Agency?*</p>
      <div className="radio-group">
        <label>
          <input
            type="radio"
            name="agency"
            value="yes"
            checked={form.agency === "yes"}
            onChange={handleChange}
          />
          Yes
        </label>
        <label>
          <input
            type="radio"
            name="agency"
            value="no"
            checked={form.agency === "no"}
            onChange={handleChange}
          />
          No
        </label>
      </div>

      <button className="btn primary" onClick={handleSubmit}>
        Create Account
      </button>
    </div>
  );
}
