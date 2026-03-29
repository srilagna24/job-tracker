import React, { useEffect, useState } from "react";
import axios from "axios";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

function Dashboard() {

  const [applications,setApplications] = useState([]);

  const fetchApplications = async () => {
    const res = await axios.get("http://localhost:5000/api/applications");
    setApplications(res.data);
  };

  useEffect(()=>{
    fetchApplications();
  },[]);

  const applied = applications.filter(a=>a.status==="Applied").length;
  const interview = applications.filter(a=>a.status==="Interview").length;
  const rejected = applications.filter(a=>a.status==="Rejected").length;
  const offer = applications.filter(a=>a.status==="Offer").length;

  const data = {
    labels:["Applied","Interview","Rejected","Offer"],
    datasets:[
      {
        data:[applied,interview,rejected,offer],
        backgroundColor:[
          "#3B82F6",
          "#FACC15",
          "#EF4444",
          "#22C55E"
        ]
      }
    ]
  };

  return (

    <div className="min-h-screen bg-slate-900 text-white p-10">

      <h1 className="text-3xl font-bold mb-8">
        Job Application Tracker
      </h1>

      <div className="grid grid-cols-4 gap-6 mb-10">

        <div className="bg-slate-800 p-6 rounded-xl shadow-lg">
          <h2>Total</h2>
          <p className="text-3xl">{applications.length}</p>
        </div>

        <div className="bg-blue-500 p-6 rounded-xl shadow-lg">
          <h2>Applied</h2>
          <p className="text-3xl">{applied}</p>
        </div>

        <div className="bg-yellow-500 p-6 rounded-xl shadow-lg">
          <h2>Interview</h2>
          <p className="text-3xl">{interview}</p>
        </div>

        <div className="bg-green-500 p-6 rounded-xl shadow-lg">
          <h2>Offer</h2>
          <p className="text-3xl">{offer}</p>
        </div>

      </div>

      <div className="bg-slate-800 p-6 rounded-xl shadow-lg mb-10">
        <h2 className="text-xl mb-4">Application Status</h2>
        <div className="w-96">
          <Pie data={data}/>
        </div>
      </div>

      <div className="bg-slate-800 rounded-xl p-6 shadow-lg">

        <table className="w-full">

          <thead>
            <tr className="border-b border-slate-600">
              <th className="py-3 text-left">Company</th>
              <th className="text-left">Role</th>
              <th className="text-left">Status</th>
              <th className="text-left">Date</th>
            </tr>
          </thead>

          <tbody>

            {applications.map((app)=>(
              <tr key={app._id} className="border-b border-slate-700">

                <td className="py-3">{app.company}</td>
                <td>{app.role}</td>
                <td>{app.status}</td>
                <td>{app.date}</td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>

  );
}

export default Dashboard;
