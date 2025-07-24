
import React from 'react';
import { Card, Button, Row, Col } from 'antd';

const JobList = ({ jobs, onViewDetail }) => {
    return (
        <Row gutter={[16, 16]}>
            {jobs.map((job) => (
                <Col xs={24} md={12} lg={8} key={job.id}>
                    <Card
                        hoverable
                        style={{ borderRadius: '8px', marginBottom: '16px' }}
                        actions={[
                            <Button key="view" onClick={() => onViewDetail(job.id)}>
                                Xem chi tiết
                            </Button>,
                        ]}
                    >
                        <Card.Meta
                            title={job.title}
                            description={
                                <>
                                    <div>{job.company} - {job.location}</div>
                                    <div style={{ marginTop: '8px' }}>{job.description}</div>
                                </>
                            }
                        />
                    </Card>
                </Col>
            ))}
        </Row>
    );
};

export default JobList;