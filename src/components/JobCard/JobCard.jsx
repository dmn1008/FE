import React from 'react';
import { Card, Typography, Button } from 'antd';
import { Link } from 'react-router-dom';

const JobCard = ({ job }) => {
    return (
        <Card style={{ margin: '10px', borderRadius: '8px' }}>
            <Card.Meta
                title={job.title}
                description={
                    <>
                        <Typography.Text type="secondary">{job.company} - {job.location}</Typography.Text>
                        <Typography.Paragraph style={{ margin: '8px 0', color: '#666' }}>
                            {job.description.slice(0, 100)}...
                        </Typography.Paragraph>
                        <Button type="primary" href={`/jobs/${job.id}`} style={{ marginTop: '8px' }}>
                            Xem chi tiết
                        </Button>
                    </>
                }
            />
        </Card>
    );
};

export default JobCard;