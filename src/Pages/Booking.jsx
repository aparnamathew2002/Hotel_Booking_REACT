import React, { useState } from 'react';

function Booking() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    checkin_date: "",
    checkout_date: "",
    guests: "",
    roomtype: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Entered Data:\n
      Name: ${formData.name}\n
      Email: ${formData.email}\n
      Phone: ${formData.phone}\n
      Check-in: ${formData.checkin_date}\n
      Check-out: ${formData.checkout_date}\n
      Number of Guests: ${formData.guests}\n
      Room Type: ${formData.roomtype}`);
  };

  const handleClear = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      checkin_date: "",
      checkout_date: "",
      guests: "",
      roomtype: ""
    });
  };

  return (
    <>
      <section
        style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundImage:
            "url('https://img.freepik.com/free-photo/luxury-hotel-reception-hall-lounge-restaurant-with-high-ceiling_105762-1771.jpg?semt=ais_hybrid&w=740&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div
          style={{
            width: "500px",
            backgroundColor: "rgba(255, 255, 255, 0.9)",
            padding: "30px",
            borderRadius: "15px",
            boxShadow: "0px 4px 20px rgba(0,0,0,0.2)",
          }}
        >
          <h2 className="text-center mb-4">Room Booking</h2>
          <form onSubmit={handleSubmit}>
            {/* Name */}
            <label style={labelStyle}>Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
              style={inputStyle}
            />

            {/* Email */}
            <label style={labelStyle}>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
              style={inputStyle}
            />

            {/* Phone */}
            <label style={labelStyle}>Phone Number</label>
            <input
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              required
              style={inputStyle}
            />

            {/* Check-in Date */}
            <label style={labelStyle}>Check-in Date</label>
            <input
              type="date"
              name="checkin_date"
              value={formData.checkin_date}
              onChange={handleChange}
              required
              style={inputStyle}
            />

            {/* Check-out Date */}
            <label style={labelStyle}>Check-out Date</label>
            <input
              type="date"
              name="checkout_date"
              value={formData.checkout_date}
              onChange={handleChange}
              required
              style={inputStyle}
            />

            {/* Guests */}
            <label style={labelStyle}>Number of Guests</label>
            <input
              type="number"
              name="guests"
              placeholder="Enter number of guests"
              value={formData.guests}
              onChange={handleChange}
              required
              style={inputStyle}
            />
            
            {/* Room Type */}
<label style={labelStyle}>Room Type</label>
<select
  name="roomType"
  value={formData.roomType}
  onChange={handleChange}
  required
  style={inputStyle}
>
  <option value="">-- Select Room Type --</option>
  <option value="single">Single Room</option>
  <option value="double">Double Room</option>
  <option value="twin">Twin Room</option>
  <option value="deluxe">Deluxe Room</option>
  <option value="suite">Suite</option>
  <option value="family">Family Room</option>
</select>


            {/* Buttons */}
            <div style={{ textAlign: "center", marginTop: "20px" }}>
              <button
                type="submit"
                style={submitBtn}
              >
                Submit
              </button>
              <button
                type="button"
                onClick={handleClear}
                style={clearBtn}
              >
                Clear
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}

// Styles
const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "15px",
  borderRadius: "5px",
  border: "1px solid #ccc",
  fontSize: "16px",
};

const labelStyle = {
  fontWeight: "bold",
  display: "block",
  marginBottom: "5px",
  color: "#333",
};

const submitBtn = {
  padding: "10px 20px",
  backgroundColor: "#1976d2",
  color: "#fff",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};

const clearBtn = {
  padding: "10px 20px",
  marginLeft: "10px",
  backgroundColor: "#f44336",
  color: "#fff",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};

export default Booking;
