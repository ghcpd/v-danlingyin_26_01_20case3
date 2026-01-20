import { useState } from 'react'

function App() {
  const [appointments, setAppointments] = useState([])
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    name: ''
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Validate that all fields are filled
    if (!formData.date || !formData.time || !formData.name) {
      alert('Please fill in all fields')
      return
    }

    // Create new appointment
    const newAppointment = {
      id: Date.now(),
      date: formData.date,
      time: formData.time,
      name: formData.name,
      datetime: new Date(`${formData.date}T${formData.time}`)
    }

    // Add to appointments and sort
    const updatedAppointments = [...appointments, newAppointment].sort(
      (a, b) => a.datetime - b.datetime
    )
    
    setAppointments(updatedAppointments)
    
    // Reset form
    setFormData({
      date: '',
      time: '',
      name: ''
    })
  }

  const formatDateTime = (date, time) => {
    const dateObj = new Date(`${date}T${time}`)
    return dateObj.toLocaleString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="container">
      <h1>Appointment Booking</h1>
      
      <form onSubmit={handleSubmit} className="booking-form">
        <div className="form-group">
          <label htmlFor="date">Date:</label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="time">Time:</label>
          <input
            type="time"
            id="time"
            name="time"
            value={formData.time}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Enter your name"
            required
          />
        </div>

        <button type="submit" className="book-button">
          Book Appointment
        </button>
      </form>

      <div className="appointments-section">
        <h2>Booked Appointments</h2>
        {appointments.length === 0 ? (
          <p className="no-appointments">No appointments booked yet.</p>
        ) : (
          <ul className="appointments-list">
            {appointments.map((appointment) => (
              <li key={appointment.id} className="appointment-item">
                <div className="appointment-datetime">
                  {formatDateTime(appointment.date, appointment.time)}
                </div>
                <div className="appointment-name">
                  {appointment.name}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default App
