import { useState } from 'react'

function App() {
  const [appointments, setAppointments] = useState([])
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    time: ''
  })
  const [error, setError] = useState('')

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Validate empty fields
    if (!formData.name.trim() || !formData.date || !formData.time) {
      setError('All fields are required')
      return
    }

    // Create new appointment
    const newAppointment = {
      id: Date.now(),
      name: formData.name.trim(),
      date: formData.date,
      time: formData.time
    }

    // Add to list and sort by date/time
    setAppointments(prev => {
      const updated = [...prev, newAppointment]
      return updated.sort((a, b) => {
        const dateTimeA = new Date(`${a.date}T${a.time}`)
        const dateTimeB = new Date(`${b.date}T${b.time}`)
        return dateTimeA - dateTimeB
      })
    })

    // Reset form
    setFormData({
      name: '',
      date: '',
      time: ''
    })
  }

  const formatDate = (dateStr) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  const formatTime = (timeStr) => {
    const [hours, minutes] = timeStr.split(':')
    const date = new Date()
    date.setHours(parseInt(hours), parseInt(minutes))
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    })
  }

  return (
    <div className="app">
      <header className="header">
        <h1>📅 Appointment Booking</h1>
      </header>

      <main className="main">
        <section className="booking-form-section">
          <h2>Book an Appointment</h2>
          <form onSubmit={handleSubmit} className="booking-form">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Enter your name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="date">Date</label>
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="time">Time</label>
              <input
                type="time"
                id="time"
                name="time"
                value={formData.time}
                onChange={handleInputChange}
              />
            </div>

            {error && <p className="error-message">{error}</p>}

            <button type="submit" className="submit-btn">
              Book Appointment
            </button>
          </form>
        </section>

        <section className="appointments-section">
          <h2>Booked Appointments ({appointments.length})</h2>
          {appointments.length === 0 ? (
            <p className="no-appointments">No appointments booked yet.</p>
          ) : (
            <ul className="appointments-list">
              {appointments.map(appointment => (
                <li key={appointment.id} className="appointment-item">
                  <div className="appointment-name">{appointment.name}</div>
                  <div className="appointment-datetime">
                    <span className="appointment-date">
                      📆 {formatDate(appointment.date)}
                    </span>
                    <span className="appointment-time">
                      🕐 {formatTime(appointment.time)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
    </div>
  )
}

export default App
