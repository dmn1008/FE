// src/api/mockJobApi.js
import jobs from '../mockJobs'; // ✅ đảm bảo đường dẫn đúng với mockJobs.js

export const getJobById = async (id) => {
    await new Promise((resolve) => setTimeout(resolve, 500)); // giả delay

    const job = jobs.find((j) => j.id === Number(id)); // ép kiểu đúng
    if (!job) throw new Error('Không tìm thấy công việc!');
    return job;
};
