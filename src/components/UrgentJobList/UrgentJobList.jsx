// src/components/UrgentJobList/UrgentJobList.jsx
import React from 'react';
import './UrgentJobList.css';

const UrgentJobList = ({ jobs, onViewDetail }) => {
    const urgentJobs = jobs.filter((job) => job.hot);

    if (urgentJobs.length === 0) return null;

    return (
        <section className="urgent-jobs-section">
            <h2>🔥 Việc làm tuyển gấp</h2>
            <div className="urgent-jobs-grid">
                {urgentJobs.map((job) => (
                    <div key={job.id} className="urgent-job-card">
                        <h3>{job.title}</h3>
                        <p><strong>{job.company}</strong> - {job.location}</p>
                        <button onClick={() => onViewDetail(job.id)}>Xem chi tiết</button>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default UrgentJobList; // ✅ Export default
