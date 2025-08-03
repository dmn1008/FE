import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-slate-700 text-white py-8">
            <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
                {/* Brand */}
                <div className="mb-6 md:mb-0 text-center md:text-left">
                    <h2 className="text-2xl font-bold">JobConnect</h2>
                    <p className="text-sm text-gray-300 mt-1">Nền tảng tuyển dụng hàng đầu Việt Nam</p>
                </div>

                {/* Links */}
                <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-8 mb-6 md:mb-0">
                    <a href="/jobs" className="text-sm hover:text-cyan-300 transition duration-300">Việc làm</a>
                    <a href="/about" className="text-sm hover:text-cyan-300 transition duration-300">Về chúng tôi</a>
                    <a href="/contact" className="text-sm hover:text-cyan-300 transition duration-300">Liên hệ</a>
                </div>

                {/* Contact and Social */}
                <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6">
                    <a href="mailto:support@jobconnect.vn" className="text-sm hover:text-cyan-300 transition duration-300 flex items-center">
                        <i className="fas fa-envelope mr-2"></i> support@jobconnect.vn
                    </a>
                    <div className="flex space-x-4">
                        <a href="https://facebook.com" className="hover:text-cyan-300 transition duration-300">
                            <i className="fab fa-facebook-f text-lg"></i>
                        </a>
                        <a href="https://linkedin.com" className="hover:text-cyan-300 transition duration-300">
                            <i className="fab fa-linkedin-in text-lg"></i>
                        </a>
                    </div>
                </div>
            </div>

            <div className="mt-6 text-center border-t border-slate-600 pt-4">
                <p className="text-sm text-gray-300">© 2025 JobConnect. Mọi quyền được bảo lưu.</p>
            </div>
        </footer>
    );
};

export default Footer;
