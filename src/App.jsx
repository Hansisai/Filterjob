
import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import JobList from "./components/JobList";
import JobDetails from "./components/JobDetails";
import FilterBar from "./components/FilterBar";

function App() {
  const [jobs, setJobs] = useState([]);
  const [allJobs, setAllJobs] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [filters, setFilters] = useState({ types: [], locations: [] });
  const [loading, setLoading] = useState(true);

  // Fetch jobs from API
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch("https://jsonfakery.com/jobs");
        const data = await response.json();
        setJobs(data);
        setAllJobs(data);
      } catch (error) {
        console.error("Error fetching jobs:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  // Handle filter changes
  const handleFilterChange = (filterType, value) => {
    setFilters((prev) => {
      const updated = { ...prev };
      if (updated[filterType].includes(value)) {
        updated[filterType] = updated[filterType].filter((item) => item !== value);
      } else {
        updated[filterType] = [...updated[filterType], value];
      }
      return updated;
    });
  };

  // Apply filters
  const filteredJobs = allJobs.filter((job) => {
    const isFullTime = job.employment_type?.toLowerCase().includes("full-time");
    const isPartTime = job.employment_type?.toLowerCase().includes("part-time");
    const isContract = job.employment_type?.toLowerCase().includes("contract");

    let typeMatch = true;
    if (filters.types.length > 0) {
      if (filters.types.includes("Full Time") && isFullTime) typeMatch = true;
      else if (filters.types.includes("Part Time") && isPartTime) typeMatch = true;
      else if (filters.types.includes("Contract") && isContract) typeMatch = true;
      else typeMatch = false;
    }

    let locationMatch = true;
    if (filters.locations.length > 0) {
      locationMatch = filters.locations.includes(job.location);
    }

    return typeMatch && locationMatch;
  });

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-center mb-6">Job Portal</h1>

      {loading ? (
        <p className="text-center">Loading jobs...</p>
      ) : (
        <div className="grid grid-cols-4 gap-4">
          {/* Left Sidebar - Filters */}
          <div className="col-span-1">
            <FilterBar
              jobs={allJobs}
              filters={filters}
              handleFilterChange={handleFilterChange}
            />
          </div>

          {/* Center - Job List */}
          <div className="col-span-2">
            <JobList jobs={filteredJobs} setSelectedJob={setSelectedJob} />
          </div>

          {/* Right Sidebar - Job Details */}
          <div className="col-span-1">
            {selectedJob && <JobDetails job={selectedJob} />}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
