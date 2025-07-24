import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Spin, Typography, message } from 'antd';
import { getJobById } from '../../api/mockJobApi'; // ⬅️ mock gọi API

const JobDetailPage = () => {
    const { id } = useParams();
    const [job, setJob] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchJob = async () => {
            try {
                const data = await getJobById(id);
                setJob(data);
            } catch (error) {
                message.error(error.message || 'Lỗi khi tải công việc');
            } finally {
                setLoading(false);
            }
        };

        fetchJob();
    }, [id]);

    if (loading) return <Spin tip="Đang tải dữ liệu..." style={{ margin: '100px auto', display: 'block' }} />;

    if (!job) return <Typography.Text>Công việc không tồn tại</Typography.Text>;

    return (
        <div style={{ padding: 24 }}>
            <Typography.Title>{job.title}</Typography.Title>
            <Typography.Paragraph><strong>Công ty:</strong> {job.company}</Typography.Paragraph>
            <Typography.Paragraph><strong>Địa điểm:</strong> {job.location}</Typography.Paragraph>
            <Typography.Paragraph><strong>Mô tả:</strong> {job.description}</Typography.Paragraph>
        </div>
    );
};

export default JobDetailPage;
