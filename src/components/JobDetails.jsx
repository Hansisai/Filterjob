function JobDetails({ job }) {
  return (
    <div className="p-4 border rounded shadow">
      <h2 className="text-lg font-bold mb-2">{job.title}</h2>
      <p className="text-gray-700 mb-1">{job.company_name} - {job.location}</p>
      <p className="text-gray-600 mb-2">{job.employment_type} | {job.salary_from} - {job.salary_to}</p>

      <h3 className="font-semibold mt-3">Description</h3>
      <p className="text-sm mb-2">{job.description}</p>

      <h3 className="font-semibold mt-3">Requirements</h3>
      {job.requirements ? (
        <ul className="list-disc list-inside text-sm mb-2">
          {job.requirements.map((req, i) => <li key={i}>{req}</li>)}
        </ul>
      ) : (
        <p className="text-sm text-gray-500">No requirements listed.</p>
      )}

      <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 mt-3 w-full">
        APPLY NOW
      </button>
    </div>
  );
}

export default JobDetails;
