import { Row, Col, Select, Input, Button } from 'antd';
import { SearchOutlined } from '@ant-design/icons';

const { Option } = Select;

const SearchAndFeatured = ({ onSearch }) => {
    const handleSearch = (values) => {
        onSearch(values);
    };

    return (
        <div className="search-bar-wrapper" style={{ background: '#fff', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)', marginTop: '20px' }}>
            <Row gutter={[16, 16]} align="middle" justify="center">
                <Col xs={24} md={6}>
                    <Input
                        placeholder="Nhập vị trí công việc"
                        onPressEnter={(e) => handleSearch({ query: e.target.value })}
                        style={{ width: '100%' }}
                        allowClear
                        prefix={<SearchOutlined />}
                    />
                </Col>
                <Col xs={12} md={4}>
                    <Select defaultValue="Tất cả địa điểm" style={{ width: '100%' }} onChange={(value) => handleSearch({ location: value })}>
                        {['Tất cả địa điểm', 'Hà Nội', 'Hồ Chí Minh', 'Đà Nẵng', 'Miền Bắc', 'Miền Nam', 'Miền Trung'].map((loc) => (
                            <Option key={loc} value={loc}>{loc}</Option>
                        ))}
                    </Select>
                </Col>
                <Col xs={12} md={4}>
                    <Select defaultValue="Mức lương" style={{ width: '100%' }} onChange={(value) => handleSearch({ salary: value })}>
                        {['Mức lương', 'Thương lượng', '1-3 triệu', '3-5 triệu', '5-7 triệu', '7-10 triệu'].map((sal) => (
                            <Option key={sal} value={sal}>{sal}</Option>
                        ))}
                    </Select>
                </Col>
                <Col xs={12} md={4}>
                    <Select defaultValue="Kinh nghiệm" style={{ width: '100%' }} onChange={(value) => handleSearch({ experience: value })}>
                        {['Kinh nghiệm', 'Chưa có', '1 năm', '2 năm', '3 năm'].map((exp) => (
                            <Option key={exp} value={exp}>{exp}</Option>
                        ))}
                    </Select>
                </Col>
                <Col xs={12} md={3}>
                    <Button type="primary" icon={<SearchOutlined />} onClick={() => handleSearch({})} block>
                        Tìm việc
                    </Button>
                </Col>
            </Row>
        </div>
    );
};

export default SearchAndFeatured;
