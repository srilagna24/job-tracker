import React, { useState } from "react";
import axios from "axios";

function AddApplication() {

  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");
  const [date, setDate] = useState("");
  const [link, setLink] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newApplication = {
      company,
      role,
      status,
      date,
      link
    };

    try {
      await axios.post("http://localhost:5000/api/applications", newApplication);
      alert("Application Added Successfully");

      setCompany("");
      setRole("");
      setStatus("Applied");
      setDate("");
      setLink("");

    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div style={{padding:"40px"}}>
      <h2>Add Job Application</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Company"
          value={company}
          onChange={(e)=>setCompany(e.target.value)}
          required
        />

        <br/><br/>

        <input
          type="text"
          placeholder="Role"
          value={role}
          onChange={(e)=>setRole(e.target.value)}
          required
        />

        <br/><br/>

        <select
          value={status}
          onChange={(e)=>setStatus(e.target.value)}
        >
          <option>Applied</option>
          <option>Interview</option>
          <option>Rejected</option>
          <option>Offer</option>
        </select>

        <br/><br/>

        <input
          type="date"
          value={date}
          onChange={(e)=>setDate(e.target.value)}
        />

        <br/><br/>

        <input
          type="text"
          placeholder="Application Link"
          value={link}
          onChange={(e)=>setLink(e.target.value)}
        />

        <br/><br/>

        <button type="submit">Add Application</button>

      </form>
    </div>
  );
}

export default AddApplication;