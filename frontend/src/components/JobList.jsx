import { useEffect, useState } from 'react';
import api from '../api/axios';

function JobList({ refresh, onEdit }) {
    const [jobs, setJobs] = useState([]);
    const [search, setSearch] = useState('');

    useEffect(() => {
        async function fetchJobs() {
            try {
                const response = await api.get('jobs/');
                setJobs(response.data);
            } catch (error) {
                alert('Unable to fetch jobs.');
            }
        }

        fetchJobs();
    }, [refresh]);

    async function deleteJob(id) {
        try {
            await api.delete(`jobs/${id}/delete/`);
            setJobs(prevJobs => prevJobs.filter(job => job.id !== id));        } catch (error) {
            alert('Unable to delete job. Please try again.');
        }
    }

    const filteredJobs = jobs.filter((job) =>
        job.company.toLowerCase().includes(search.toLowerCase())
    );
    const totalJobs = jobs.length;

const appliedCount = jobs.filter(
    (job) => job.status === 'Applied'
).length;

const interviewCount = jobs.filter(
    (job) => job.status === 'Interview'
).length;

const selectedCount = jobs.filter(
    (job) => job.status === 'Selected'
).length;


    return (
        <div>
            <h2>My Job Applications</h2>
            <div className="dashboard-summary">
    <div>
        <h3>{totalJobs}</h3>
        <p>Total Applications</p>
    </div>

    <div>
        <h3>{appliedCount}</h3>
        <p>Applied</p>
    </div>

    <div>
        <h3>{interviewCount}</h3>
        <p>Interviews</p>
    </div>

    <div>
        <h3>{selectedCount}</h3>
        <p>Selected</p>
    </div>
</div>


            <input
                type="text"
                placeholder="Search by company name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {filteredJobs.map((job) => (
                <div className="job-card" key={job.id}>
                    <h3>{job.company}</h3>
                    <p>Role: {job.role}</p>
                    <p>Location: {job.location}</p>
                    <p>Status: {job.status}</p>

                    <button onClick={() => onEdit(job)}>
                        Edit
                    </button>

                    <button onClick={() => {
                        if (window.confirm('Are you sure you want to delete this application?')) {
                            deleteJob(job.id);
                        }
                    }}>
                        Delete
                    </button>
                </div>
            ))}

            {filteredJobs.length === 0 && (
                <p>No matching applications found.</p>
            )}
        </div>
    );
}

export default JobList;