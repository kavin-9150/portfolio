import React from "react";
import "./Certification.css";

function Certifications() {
  const certs = [
    {
      name: "Database Management System (DBMS)",
      provider: "NPTEL",
      details:
        "Completed NPTEL-certified course on DBMS covering relational models, SQL queries, ER diagrams, normalization, transactions, and indexing.",
    },
    {
      name: "Machine Learning Certification",
      provider: "Simplilearn",
      details:
        "Completed introductory Machine Learning training including supervised and unsupervised algorithms, model building, and evaluation techniques.",
    },
    {
      name: "Data Mining Certification",
      provider: "Simplilearn",
      details:
        "Learned data preprocessing, clustering, classification, pattern discovery, and real-world data extraction techniques.",
    },
  ];

  return (
    <div className="cert-container">
      <h1 className="cert-title">Certifications</h1>

      <div className="cert-grid">
        {certs.map((c) => (
          <div className="cert-card" key={c.name}>
            <h3 className="cert-name">{c.name}</h3>
            <p className="cert-provider">{c.provider}</p>
            <p className="cert-details">{c.details}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Certifications;
