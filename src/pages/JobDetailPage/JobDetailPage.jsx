import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Spin, message } from 'antd';
import { getJobById } from '../../api/mockJobApi';
import JobDetails from '../../components/JobDetails/JobDetails'; // ✅ Dùng giao diện đẹp

const JobDetailPage = () => {
    const { id } = useParams();

    console.log('ID từ URL:', id); // Log ID lấy từ params

    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const data = await getJobById(id);
                console.log('Job fetched:', data); // Log dữ liệu job sau khi lấy được
                setJob(data);
            } catch (error) {
                console.error('Lỗi khi lấy job:', error); // Log lỗi chi tiết
                message.error(error.message || 'Lỗi khi tải công việc');
            } finally {
                setLoading(false);
            }
        };

        fetchJob();
    }, [id]);

    if (loading) {
        console.log('Đang tải dữ liệu...'); // Log trạng thái loading
        return <Spin tip="Đang tải dữ liệu..." style={{ margin: '100px auto', display: 'block' }} />;
    }

    if (!job) {
        console.log('Không tìm thấy công việc với ID:', id); // Log khi không tìm thấy job
        return <div style={{ padding: 24 }}>Công việc không tồn tại</div>;
    }

    return (
        <JobDetails
            title={job.title}
            salary={job.salary || "Thỏa thuận"}
            deadline={job.deadline || "Không rõ"}
            location={job.location || "Không rõ"}
            views={job.views || 0}
            position={job.position || "Không rõ"}
            type={job.type || "Không rõ"}
            education={job.education || "Không yêu cầu"}
            skills={job.skills || "Không rõ"}
            quantity={job.quantity || 1}
            duration={job.duration || "Không rõ"}
            workplace={job.workplace || "Không rõ"}
            description={
                Array.isArray(job.description)
                    ? job.description
                    : [job.description || "Không có mô tả."]
            }
            requirements={job.requirements || ["Không có yêu cầu cụ thể."]}
            benefits={job.benefits || ["Chưa rõ quyền lợi."]}
        />
    );
};

export default JobDetailPage;
