// src/mockJobs.js

import cty1 from './assets/images/cty1.png';
import cty2 from './assets/images/cty2.png';
import cty3 from './assets/images/cty3.png';
import cty4 from './assets/images/cty4.png';

const jobs = [
    {
        id: 1,
        title: 'Tuyển Nhân Viên Hành Chính Nhân Sự-Mức Lương Upto 12Triệu',
        company: 'CHI NHÁNH CÔNG TY TNHH MỘT THÀNH VIÊN BCA',
        location: 'Hà Nội',
        description: 'Mô tả chi tiết công việc hành chính nhân sự...',
        hot: true,
        companyImage: cty1,
        salary: 'Thương lượng',
        daysLeft: 28
    },
    {
        id: 2,
        title: 'Chuyên Viên Design Marketing',
        company: 'Công ty XYZ',
        location: 'Hồ Chí Minh',
        description: 'Mô tả công việc chuyên viên design marketing...',
        hot: false,
        companyImage: cty2,
        salary: '15 triệu - 20 triệu',
        daysLeft: 28
    },
    {
        id: 3,
        title: 'Chuyên Viên Design Marketing',
        company: 'CÔNG TY CỔ PHẦN THIẾT KẾ ĐẦU TƯ XÂY DỰNG SIG',
        location: 'Đà Nẵng',
        description: 'Mô tả công việc chuyên viên design marketing SIG...',
        hot: true,
        companyImage: cty3,
        salary: '20 triệu - 25 triệu',
        daysLeft: 28
    },
    {
        id: 4,
        title: 'Kỹ Sư Hệ Thống Điện - Lương 15tr -20tr/tháng',
        company: 'Công ty GHI',
        location: 'Hà Nội',
        description: 'Mô tả công việc kỹ sư hệ thống điện...',
        hot: false,
        companyImage: cty4,
        salary: '10 triệu - 15 triệu',
        daysLeft: 28
    },
    {
        id: 5,
        title: 'TRỢ LÝ GIÁM ĐỐC - PERSONAL ASSISTANT',
        company: 'Công ty JKL',
        location: 'Hồ Chí Minh',
        description: 'Mô tả trợ lý giám đốc...',
        hot: true,
        companyImage: cty1,
        salary: '12 triệu - 18 triệu',
        daysLeft: 28
    },
    {
        id: 6,
        title: 'TRỢ LÝ GIÁM ĐỐC - PERSONAL ASSISTANT',
        company: 'Công ty MNO',
        location: 'Miền Trung',
        description: 'Mô tả trợ lý giám đốc khu vực miền Trung...',
        hot: false,
        companyImage: cty1,
        salary: '25 triệu - 30 triệu',
        daysLeft: 28
    },
    {
        id: 7,
        title: 'TRỢ LÝ GIÁM ĐỐC - PERSONAL ASSISTANT',
        company: 'Công ty PQR',
        location: 'Hà Nội',
        description: 'Mô tả trợ lý giám đốc công ty PQR...',
        hot: true,
        companyImage: cty1,
        salary: '15 triệu - 20 triệu',
        daysLeft: 28
    },
    // ... bạn có thể thêm các job còn lại tương tự
];

export default jobs;
