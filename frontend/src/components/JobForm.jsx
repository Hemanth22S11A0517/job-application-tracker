import api from '../api/axios';
import { useState,useEffect } from "react";
function JobForm({selectedJob, onJobSaved}){
    const [company, setCompany] = useState('');
    const [role, setRole] = useState('');
    const [location, setLocation] = useState('');
    const [status, setStatus] = useState('Applied');
    useEffect(() => {
    if (selectedJob) {
        setCompany(selectedJob.company);
        setRole(selectedJob.role);
        setLocation(selectedJob.location);
        setStatus(selectedJob.status);
    }

    }, [selectedJob]);

    async function handleSubmit(e){
        e.preventDefault();
        const jobData = {
            company,
            role,
            location,
            status
        };
        try {
        if (selectedJob) {
        await api.put(`jobs/${selectedJob.id}/`, jobData);
    } else {
        await api.post('jobs/', jobData);
    }

    setCompany('');
    setRole('');
    setLocation('');
    setStatus('Applied');
    onJobSaved();

}
catch (error){
    alert("Something went wrong. Please try again.")
}
}
    return(
        <div className='form-container'>
            <h2>{selectedJob ? 'Update Job Application' : 'Add Job Application'}</h2>

            <form onSubmit={handleSubmit}> 
           <input
    type="text"
    placeholder="Company Name"
    value={company}
    onChange={(e) => setCompany(e.target.value)}
    required
/>
            <input type="text" placeholder="Job Role" value={role} onChange={(e)=> setRole(e.target.value)} required/>
            <input type="text" placeholder="Location" value={location} onChange={(e)=>setLocation(e.target.value)}/>
            <select value={status}
            onChange={(e)=>setStatus(e.target.value)}>
                
                <option>Applied</option>
                <option>Interview</option>
                <option>Selected</option>
                <option>Rejected</option>
            </select>
            <button type="submit">
    {selectedJob ? 'Update Application' : 'Add Application'}
</button>
            {selectedJob && (
    <button
        type="button"
        onClick={() => {
            setCompany('');
            setRole('');
            setLocation('');
            setStatus('Applied');
            onJobSaved();
        }}
    >
        Cancel Edit
    </button>
)}

            </form>
        </div>
    );
}
export default JobForm;
