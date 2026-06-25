import { useState } from "react";
import "./booking.css";
import { services as allServices } from "../data/services";

function Booking() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
  });

  // Get unique services
  const services = allServices.map((s) => s.title);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `
*New Booking Request from Ansena Electronics Website:*

Name: ${form.name}
Phone: ${form.phone}
Service: ${form.service}
Date: ${form.date}
Time: ${form.time}

Please confirm your booking.
    `;

    // WhatsApp redirect
    window.open(
      `https://wa.me/919361604753?text=${encodeURIComponent(message)}`,
      "_blank"
    );

    // Reset form
    setForm({
      name: "",
      phone: "",
      service: "",
      date: "",
      time: "",
    });
  };

  return (
    <div className="bookingContainer">
      <h2>Book a Service</h2>
      <p className="booking-subtitle">Fill the form below to book our services</p>

      <form onSubmit={handleSubmit} className="bookingForm">
        <div className="form-group">
          <label htmlFor="name">Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter your full name"
            value={form.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone Number *</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            placeholder="Enter your phone number"
            value={form.phone}
            onChange={handleChange}
            pattern="[0-9]{10}"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="service">Select Service *</label>
          <select 
            id="service"
            name="service" 
            value={form.service}
            onChange={handleChange} 
            required
          >
            <option value="">Choose a service...</option>
            {services.map((s, i) => (
              <option key={i} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="date">Preferred Date *</label>
          <input 
            type="date" 
            id="date"
            name="date" 
            value={form.date}
            onChange={handleChange} 
            required 
          />
        </div>

        <div className="form-group">
          <label htmlFor="time">Preferred Time *</label>
          <input 
            type="time" 
            id="time"
            name="time" 
            value={form.time}
            onChange={handleChange} 
            required 
          />
        </div>

        <button type="submit" className="submit-btn">
          Book Now via WhatsApp
        </button>
      </form>
    </div>
  );
}

export default Booking;