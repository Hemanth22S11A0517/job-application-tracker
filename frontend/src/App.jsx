import './App.css';
import JobForm from "./components/JobForm";
import JobList from "./components/JobList";
import { useState } from "react";
function App(){
  const [selectedJob, setSelectedJob] = useState(null);
const [refresh, setRefresh] = useState(0);

  return(
    <div className="app-container">
      <h1>Job Application Tracker</h1>
      <p>Keep track of every opportunity. Stay ready for the next one.</p>
      <JobForm
    selectedJob={selectedJob}
    onJobSaved={() => {
        setSelectedJob(null);
        setRefresh(prev =>prev + 1);
    }}
/>

<JobList
    refresh={refresh}
    onEdit={setSelectedJob}
/>
    </div>
  )
}
export default App;