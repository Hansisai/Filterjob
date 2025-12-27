function JobList({ jobs, setSelectedJob }) {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-3 text-center">Latest Job Openings</h2>
      {jobs.length === 0 && <p className="text-center">No jobs match your filters.</p>}
      {jobs.map((job) => (
        <div
          key={job.id}
          className="border p-4 mb-3 rounded shadow cursor-pointer hover:bg-gray-50"
          onClick={() => setSelectedJob(job)}
        >
          <h3 className="font-bold">{job.title}</h3>
          <p>{job.company_name} - {job.location}</p>
          <p className="text-sm text-gray-600">
            {job.employment_type} | {job.salary_from} - {job.salary_to}
          </p>
          <p className="text-blue-600 underline">View Description</p>
        </div>
      ))}
    </div>
  );
}

export default JobList;
