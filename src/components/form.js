import React, { useState } from "react";
import "./form.css";

function Form() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    role: "",
  });

  const [cards, setCards] = useState([]);

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }

    if (!formData.role.trim()) {
      newErrors.role = "Role is required";
    }

    const isDuplicate = cards.some(
      (card) =>
        card.firstName.toLowerCase() === formData.firstName.toLowerCase() &&
        card.lastName.toLowerCase() === formData.lastName.toLowerCase() &&
        card.role.toLowerCase() === formData.role.toLowerCase()
    );

    if (isDuplicate) {
      newErrors.duplicate = "This user already exists";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) return;

    setCards([...cards, formData]);

    setFormData({
      firstName: "",
      lastName: "",
      role: "",
    });

    setErrors({});
  };

  return (
    <div>
      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="firstName"
          placeholder="Enter First Name"
          value={formData.firstName}
          onChange={handleChange}
        />
        {errors.firstName && <p className="error">{errors.firstName}</p>}
        <br />

        <input
          type="text"
          name="lastName"
          placeholder="Enter Last Name"
          value={formData.lastName}
          onChange={handleChange}
        />
        {errors.lastName && <p className="error">{errors.lastName}</p>}
        <br />

        <input
          type="text"
          name="role"
          placeholder="Enter Role"
          value={formData.role}
          onChange={handleChange}
        />
        {errors.role && <p className="error">{errors.role}</p>}
        <br />

        <button type="submit">ADD</button>
        {errors.duplicate && <p className="error">{errors.duplicate}</p>}
      </form>

      {/* CARDS */}
      <div className="card-container">
        {cards.map((card, index) => (
          <div key={index} className="card">
            <h3>
              {card.firstName} {card.lastName}
            </h3>
            <p>{card.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Form;
