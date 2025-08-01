import './index.css'

const DoctorCard = ({doctor,onSelectDoctor}) => {
    return (
        <div className='doctor-card'>
            <img src={doctor.image} alt={doctor.name} className='doctor-image' /> 
            <h3 className='doctor-name'>{doctor.name}</h3>
            <p className='doctor-specialization'>{doctor.specialization}</p>
            <p className={`avalability ${doctor.available ? 'available' : 'not-available'}`}>{doctor.available ? 'Available' : 'Not Available'}</p>
            {doctor.available && (
                <button className='book-button' onClick={()=> onSelectDoctor(doctor)}> Book Appointment </button>
            )}
        </div>
    );
};

export default DoctorCard