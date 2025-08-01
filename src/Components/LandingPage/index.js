import React,{useState,useEffect} from "react";
import './index.css'
import DoctorCard from '../DoctorCard'
import AppointmentForm from '../AppointmentForm';

const LandingPage = () => {
    const [doctors,setDoctors] = useState([]);
    const [selectedDoctor,setSelectedDoctor] = useState(null);
    const [confirmation,setConfirmation] = useState('');
    const [searchTerm,setSearchTerm] = useState('');

    useEffect(()=> {
        fetch('/doctors.json').then((res)=> res.json()).then((data)=>setDoctors(data));
    },[]);
    
    const BooktoClick = (doctor) => {
        selectedDoctor(doctor);
        setConfirmation('');
    }
    const handleSelectDoctor = (doctor) => {
        setSelectedDoctor(doctor)
    }

    const FormSubmit = (formData) => {
        const message = `You Successfully Booked an Appointment with ${selectedDoctor.name} on ${formData.date} at ${formData.time}. `;
        setConfirmation(message);
        setSelectedDoctor(null)
    };
    const filteredDoctors = doctors.filter((doctor)=> doctor.name.toLowerCase().includes(searchTerm.toLowerCase()))
    return (
        <div className='landing-container'>
            <h1 className='Title'>Available Doctors</h1>
            <input type='search' placeholder="Search by name or specialization" className="search-input" value={searchTerm} onChange={(e)=>setSearchTerm(e.target.value)} />
            {confirmation && <div className="confirmation-msg">{confirmation}</div>}
            <div className='grid'>{filteredDoctors.map((doctor)=>(
                <DoctorCard key={doctor.id} doctor={doctor} onSelectDoctor = {setSelectedDoctor}/>
            ))}
            </div>
            {selectedDoctor && ( <AppointmentForm doctor={selectedDoctor} onSubmit={FormSubmit}/>)}
            
        </div>
    );
};
export default LandingPage