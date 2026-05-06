import React, { useEffect, useState } from "react";
import axios from "axios";

function Attendance() {
  const [data, setData] = useState([]);

  // GET data
  const fetchData = async () => {
    const res = await axios.get("http://localhost:5000/api/attendance");
    setData(res.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // UPDATE
  const updateStatus = async (id, status) => {
    await axios.put(`http://localhost:5000/api/attendance/${id}`, {
      status,
    });
    fetchData();
  };

  // DELETE
  const deleteRecord = async (id) => {
    await axios.delete(`http://localhost:5000/api/attendance/${id}`);
    fetchData();
  };

  return (
    <div>
      <h2>Student Attendance</h2>

      <table border="1" align="center">
        <thead>
          <tr>
            <th>Name</th>
            <th>Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {data.map((item) => (
            <tr key={item._id}>
              <td>{item.name}</td>
              <td>{item.date}</td>
              <td>{item.status}</td>
              <td>
                <button onClick={() => updateStatus(item._id, "Present")}>
                  Present
                </button>
                <button onClick={() => updateStatus(item._id, "Absent")}>
                  Absent
                </button>
                <button onClick={() => deleteRecord(item._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Attendance;