import React from 'react';
import { Row, Col, Card, Typography } from 'antd';

const FeaturedCategories = () => {
    const categories = [
        { name: 'Kinh doanh', count: 14424 },
        { name: 'Tài chính / Kế toán / Kiểm toán', count: 5005 },
        { name: 'Công nghệ thông tin', count: 1835 },
        { name: 'Quảng cáo / Marketing / PR', count: 4194 },
        { name: 'Hành chính / Thư ký / Trợ lý', count: 3133 },
        { name: 'Bất động sản', count: 2023 },
        { name: 'Xây dựng', count: 1796 },
        { name: 'Tất cả ngành nghề', count: 0 },
    ];

    return (
        <div className="featured-categories" style={{ marginBottom: '20px', padding: '0 16px' }}>
            <Typography.Title level={4} style={{ marginBottom: '16px', textAlign: 'center' }}>
                Ngành nghề nổi bật
            </Typography.Title>
            <Row gutter={[16, 16]}>
                {categories.map((category, index) => (
                    <Col xs={12} sm={6} md={6} key={index}>
                        <Card hoverable style={{ textAlign: 'center', height: '100%' }}>
                            <Typography.Text style={{ color: '#1890ff' }}>{category.count} việc</Typography.Text>
                            <Typography.Title level={5} style={{ margin: '8px 0' }}>
                                {category.name}
                            </Typography.Title>
                        </Card>
                    </Col>
                ))}
            </Row>
        </div>
    );
};

export default FeaturedCategories;