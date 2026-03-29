import { useState } from "react";

function AddJob({ setApplications }) {

  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newApplication = {
      company,
      role,
      status: "Applied"
    };

    setApplications(prev => [...prev, newApplication]);

    setCompany("");
    setRole("");
  };

  return (
    <div>

      <h1>Add Job</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />

        <input
          type="text"
          placeholder="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />

        <button type="submit">Add</button>

      </form>

    </div>
  );
}

export default AddJob;