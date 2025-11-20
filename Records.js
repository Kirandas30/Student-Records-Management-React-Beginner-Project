import React from 'react';

const studentData = [
  { name: 'Kiran Das', registrationNo: '123', section: 'A' },
  { name: 'Kalyani Das', registrationNo: '456', section: 'B' },
  { name: 'Jyotirekha Jena', registrationNo: '789', section: 'C' },
];

function Records() {
  return (
    <div className="page">
      <h2>Student Records</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Registration No.</th>
            <th>Section</th>
          </tr>
        </thead>
        <tbody>
          {studentData.map((student, index) => (
            <tr key={index}>
              <td>{student.name}</td>
              <td>{student.registrationNo}</td>
              <td>{student.section}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Records;
