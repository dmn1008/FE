import React from 'react';
import { Input } from 'antd';

const { Search } = Input;

const HeaderComponent = () => {
    return (
        <header className="bg-white shadow-md py-4">
            <div className="container mx-auto px-4 flex justify-between items-center">
                {/* Logo/Brand */}
                <div className="text-3xl font-extrabold text-gray-800">
                    Tìm Việc Thật Dễ
                </div>
                {/* Navigation Links */}
                <div className="flex gap-6 items-center">
                    <a href="#" className="text-gray-600 hover:text-blue-500 text-xl font-medium transition duration-200">
                        Tìm việc làm
                    </a>
                    <a href="#" className="text-gray-600 hover:text-blue-500 text-xl font-medium transition duration-200">
                        Công Ty
                    </a>
                </div>
                {/* Account Actions */}
                <div className="flex gap-4">
                    <button className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition duration-200 font-semibold text-lg">
                        Đăng ký
                    </button>
                    <button className="bg-transparent border border-blue-600 text-blue-600 px-8 py-4 rounded-lg hover:bg-blue-50 transition duration-200 font-semibold text-lg">
                        Đăng nhập
                    </button>
                </div>
            </div>
        </header>
    );
};

export default HeaderComponent;