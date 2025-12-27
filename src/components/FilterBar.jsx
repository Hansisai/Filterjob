function FilterBar({ jobs, filters, handleFilterChange }) {
  // unique job types
  const jobTypes = ["Full Time", "Part Time", "Contract"];
  // unique locations from API
  const locations = [...new Set(jobs.map((job) => job.location))];

  return (
    <div className="p-4 border rounded shadow">
      <h3 className="font-bold mb-2">Filter Jobs</h3>

      <div className="mb-4">
        <p className="font-semibold">Job Type</p>
        {jobTypes.map((type) => (
          <label key={type} className="block">
            <input
              type="checkbox"
              checked={filters.types.includes(type)}
              onChange={() => handleFilterChange("types", type)}
            />{" "}
            {type}
          </label>
        ))}
      </div>

      <div>
        <p className="font-semibold">Location</p>
        {locations.map((loc) => (
          <label key={loc} className="block">
            <input
              type="checkbox"
              checked={filters.locations.includes(loc)}
              onChange={() => handleFilterChange("locations", loc)}
            />{" "}
            {loc}
          </label>
        ))}
      </div>
    </div>
  );
}

export default FilterBar;
