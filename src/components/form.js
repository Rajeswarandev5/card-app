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
  const [currentIndex, setCurrentIndex] = useState(0);

  const CARDS_PER_PAGE = 3;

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

    const newCards = [...cards, formData];
    setCards(newCards);

    // Auto-scroll to the newest page if a new card is added
    if (newCards.length > CARDS_PER_PAGE) {
      setCurrentIndex(Math.max(0, newCards.length - CARDS_PER_PAGE));
    }

    setFormData({
      firstName: "",
      lastName: "",
      role: "",
    });

    setErrors({});
  };

  const handleNext = () => {
    if (currentIndex < cards.length - CARDS_PER_PAGE) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <div className="form-wrapper animate-fade-in">
      <form className="form glass-panel" onSubmit={handleSubmit}>
        <div className="input-group">
          <input
            className="input-field"
            type="text"
            name="firstName"
            placeholder="First Name"
            value={formData.firstName}
            onChange={handleChange}
          />
          {errors.firstName && <span className="error-text">{errors.firstName}</span>}
        </div>

        <div className="input-group">
          <input
            className="input-field"
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={formData.lastName}
            onChange={handleChange}
          />
          {errors.lastName && <span className="error-text">{errors.lastName}</span>}
        </div>

        <div className="input-group">
          <input
            className="input-field"
            type="text"
            name="role"
            placeholder="Role"
            value={formData.role}
            onChange={handleChange}
          />
          {errors.role && <span className="error-text">{errors.role}</span>}
        </div>

        <button className="submit-btn" type="submit">ADD USER</button>
        {errors.duplicate && <p className="error-text text-center mt-2">{errors.duplicate}</p>}
      </form>

      {/* CARDS */}
      <div className="carousel-wrapper">
        <button 
          className="nav-btn prev-btn" 
          onClick={handlePrev} 
          disabled={currentIndex === 0 || cards.length <= CARDS_PER_PAGE}
        >
          &#8249;
        </button>
        
        <div className="card-container">
          {cards.slice(currentIndex, currentIndex + CARDS_PER_PAGE).map((card, index) => (
            <div key={`${currentIndex}-${index}`} className="card glass-panel animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="card-avatar">
                {card.firstName.charAt(0)}{card.lastName.charAt(0)}
              </div>
              <div className="card-info">
                <h3 className="card-name">
                  {card.firstName} {card.lastName}
                </h3>
                <p className="card-role">{card.role}</p>
              </div>
            </div>
          ))}
        </div>

        <button 
          className="nav-btn next-btn" 
          onClick={handleNext} 
          disabled={currentIndex >= cards.length - CARDS_PER_PAGE || cards.length <= CARDS_PER_PAGE}
        >
          &#8250;
        </button>
      </div>
    </div>
  );
}

export default Form;
