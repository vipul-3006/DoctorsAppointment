import { useState } from "react";
import './index.css'

const AppointmentFrom  = ({doctor,onSubmit}) => {
    const [formData,setFormData] = useState({
        patientName: '',
        email:'',
        date:'',
        time:'',
    })
    const handleChange = (e) => {
        setFormData((prev) => ({
            ...prev,[e.target.name]:e.target.value,
        }));
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
        setFormData({
            patientName:'',
            email:'',
            date:'',
            time:'',
        });
    }

    return (
        <div className="form-container">
            <h2 className="heading">Book Appointment with {doctor.name}</h2>
            <form onSubmit={handleSubmit} className="appointment-form">
                <input type='text' name='patientName' onChange={handleChange} value={formData.patientName} placeholder="Your Name" required />
                <input type="email" name='email' value={formData.email} onChange={handleChange} placeholder="Email" required />
                <input type='date' name='date' value={formData.date} onChange={handleChange} required />
                <input type='time' name='time' value={formData.time} onChange={handleChange} required />
                <button type='submit'> Confirm Appointment</button>
            </form>
        </div>
    );
};
export default AppointmentFrom