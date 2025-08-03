import React from 'react';
import { SearchOutlined } from '@ant-design/icons';

const SearchAndFeatured = ({ onSearch }) => {
    const handleSearch = (values) => {
        onSearch(values);
    };

    return (
        <div className="search-bar-wrapper bg-gradient-to-br from-white to-gray-50 p-10 rounded-2xl shadow-2xl mt-10 border border-gray-100">
            <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
                <div className="w-full md:w-1/4">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Nhập vị trí công việc"
                            onKeyPress={(e) => e.key === 'Enter' && handleSearch({ query: e.target.value })}
                            className="w-full pl-16 pr-10 py-5 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/50 text-2xl font-semibold text-gray-700 placeholder-gray-400"
                        />
                        <SearchOutlined className="absolute left-6 top-1/2 transform -translate-y-1/2 text-3xl text-gray-500" />
                    </div>
                </div>
                <div className="w-full md:w-1/6">
                    <select
                        defaultValue="Tất cả địa điểm"
                        onChange={(e) => handleSearch({ location: e.target.value })}
                        className="w-full p-5 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/50 text-2xl font-semibold text-gray-700 appearance-none bg-white"
                    >
                        {['Tất cả địa điểm', 'Hà Nội', 'Hồ Chí Minh', 'Đà Nẵng', 'Miền Bắc', 'Miền Nam', 'Miền Trung'].map((loc) => (
                            <option key={loc} value={loc}>{loc}</option>
                        ))}
                    </select>
                </div>
                <div className="w-full md:w-1/6">
                    <select
                        defaultValue="Mức lương"
                        onChange={(e) => handleSearch({ salary: e.target.value })}
                        className="w-full p-5 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/50 text-2xl font-semibold text-gray-700 appearance-none bg-white"
                    >
                        {['Mức lương', 'Thương lượng', '1-3 triệu', '3-5 triệu', '5-7 triệu', '7-10 triệu'].map((sal) => (
                            <option key={sal} value={sal}>{sal}</option>
                        ))}
                    </select>
                </div>
                <div className="w-full md:w-1/6">
                    <select
                        defaultValue="Kinh nghiệm"
                        onChange={(e) => handleSearch({ experience: e.target.value })}
                        className="w-full p-5 border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/50 text-2xl font-semibold text-gray-700 appearance-none bg-white"
                    >
                        {['Kinh nghiệm', 'Chưa có', '1 năm', '2 năm', '3 năm'].map((exp) => (
                            <option key={exp} value={exp}>{exp}</option>
                        ))}
                    </select>
                </div>
                <div className="w-full md:w-1/12">
                    <button
                        onClick={() => handleSearch({})}
                        className="w-full bg-gradient-to-br from-emerald-600 to-teal-500 text-white p-6 rounded-2xl hover:from-emerald-700 hover:to-teal-600 transition-all duration-300 flex items-center justify-center text-2xl font-bold shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                    >
                        <SearchOutlined className="mr-4 text-3xl" />
                        Tìm việc
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SearchAndFeatured;