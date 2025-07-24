// Tạm thời giả lập API backend cho Job Detail

export const getJobById = async (id) => {
    const mockJobs = [
        {
            id: 1,
            title: 'Nhân viên kinh doanh',
            company: 'Công ty ABC',
            location: 'Hà Nội',
            description: 'Tìm kiếm khách hàng mới, tư vấn sản phẩm, ký kết hợp đồng.',
        },
        {
            id: 2,
            title: 'Lập trình viên ReactJS',
            company: 'Công ty XYZ',
            location: 'Hồ Chí Minh',
            description: 'Phát triển giao diện bằng ReactJS, làm việc với REST API.',
        },
        {
            id: 3,
            title: 'Kế toán trưởng',
            company: 'Công ty Kế Toán ABC',
            location: 'Đà Nẵng',
            description: 'Lập báo cáo tài chính và quản lý sổ sách.',
        },
    ];

    // Giả lập delay API
    await new Promise((resolve) => setTimeout(resolve, 500));

    const job = mockJobs.find((j) => j.id === parseInt(id));
    if (!job) throw new Error('Không tìm thấy công việc!');
    return job;
};
