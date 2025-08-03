import React from 'react';

const JobDetails = ({
    title = "Video Editor",
    salary = "15 triệu - 20 triệu",
    deadline = "31/08/2025",
    location = "Hồ Chí Minh",
    position = "Nhân viên",
    type = "Toàn thời gian cố định",
    education = "Trung cấp",
    quantity = 1,
}) => {
    return (
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen py-16 px-10 lg:px-20 font-sans">
            <div className="max-w-8xl mx-auto flex flex-col lg:flex-row gap-12">
                {/* Job Detail Box Left */}
                <div className="job-detail__box--left bg-white rounded-2xl shadow-xl p-8 lg:p-12 w-full lg:w-2/3">
                    <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6 border-b-2 border-gray-200 pb-4">{title}</h1>
                    <div className="job-detail__info flex flex-col lg:flex-row justify-between items-center text-base lg:text-lg mb-8">
                        <div className="job-detail__info--section mb-6 lg:mb-0 flex-1 text-center lg:text-left">
                            <div className="job-detail__info--section-icon w-12 lg:w-16 h-12 lg:h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto lg:mx-0">
                                <svg className="w-6 lg:w-8 h-6 lg:h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
                                </svg>
                            </div>
                            <div className="job-detail__info--section-content mt-3">
                                <div className="text-gray-500">Mức lương</div>
                                <div className="font-medium text-gray-800">{salary}</div>
                            </div>
                        </div>
                        <div className="job-detail__info--section mb-6 lg:mb-0 flex-1 text-center lg:text-left">
                            <div className="job-detail__info--section-icon w-12 lg:w-16 h-12 lg:h-16 bg-purple-500 rounded-full flex items-center justify-center mx-auto lg:mx-0">
                                <svg className="w-6 lg:w-8 h-6 lg:h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                                </svg>
                            </div>
                            <div className="job-detail__info--section-content mt-3">
                                <div className="text-gray-500">Địa điểm</div>
                                <div className="font-medium text-gray-800">{location}</div>
                            </div>
                        </div>
                        <div className="job-detail__info--section flex-1 text-center lg:text-left">
                            <div className="job-detail__info--section-icon w-12 lg:w-16 h-12 lg:h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto lg:mx-0">
                                <svg className="w-6 lg:w-8 h-6 lg:h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 10h2v-2h-2v2zm0-4h2V6h-2v3z" />
                                </svg>
                            </div>
                            <div className="job-detail__info--section-content mt-3">
                                <div className="text-gray-500">Hạn nộp</div>
                                <div className="font-medium text-gray-800">{deadline}</div>
                            </div>
                        </div>
                    </div>
                    <div className="job-detail__info--actions flex space-x-6 mb-8">
                        <button className="bg-green-600 text-white px-6 py-3 lg:px-8 lg:py-4 rounded-lg text-base lg:text-lg font-medium hover:bg-green-700 transition-colors">
                            Ứng tuyển ngay
                        </button>
                        <button className="bg-gray-200 text-gray-800 px-6 py-3 lg:px-8 lg:py-4 rounded-lg text-base lg:text-lg font-medium hover:bg-gray-300 transition-colors">
                            Lưu tin
                        </button>
                    </div>
                    <div className="space-y-6">
                        <div>
                            <h2 className="text-xl lg:text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-gray-200 pb-2">Chi tiết tin tuyển dụng</h2>
                            <p className="text-gray-600 text-base lg:text-lg">Cấp bậc: <span className="font-medium">{position}</span></p>
                            <p className="text-gray-600 text-base lg:text-lg">Học vấn: <span className="font-medium">{education}</span></p>
                            <p className="text-gray-600 text-base lg:text-lg">Số lượng tuyển: <span className="font-medium">{quantity} người</span></p>
                        </div>
                        <div>
                            <h2 className="text-xl lg:text-2xl font-semibold text-gray-900 mb-4 border-b-2 border-gray-200 pb-2">Mô tả công việc</h2>
                            <p className="text-gray-600 text-base lg:text-lg">Thực hiện chỉnh sửa video, phối hợp quay clip, làm việc nhóm năng động.</p>
                        </div>
                    </div>
                </div>

                {/* Job Detail Body Right */}
                <div className="job-detail__body-right w-full lg:w-1/3 space-y-8">
                    {/* Company Information */}
                    <div className="job-detail__box--right job-detail__company bg-white rounded-2xl shadow-xl p-6 lg:p-8">
                        <div className="job-detail__company--information">
                            <div className="job-detail__company--information-item company-name flex items-center mb-6">
                                <a href="https://www.topcv.vn/cong-ty/cong-ty-co-phan-rich-nguyen-academy/57563.html" className="company-logo mr-6" target="_blank">
                                    <div className="w-16 lg:w-20 h-16 lg:h-20 bg-gradient-to-br from-gray-300 to-gray-400 rounded-full flex items-center justify-center shadow-md">
                                        <span className="text-base lg:text-lg text-white">Logo</span>
                                    </div>
                                </a>
                                <div className="company-name-label">
                                    <a href="https://www.topcv.vn/cong-ty/cong-ty-co-phan-rich-nguyen-academy/57563.html" className="name text-base lg:text-lg font-medium text-gray-900 hover:text-green-600 transition-colors" target="_blank">
                                        Công ty Cổ Phần Rich Nguyen Academy
                                    </a>
                                    <div className="company-subdetail-label text-sm lg:text-base text-gray-500 mt-2"></div>
                                </div>
                            </div>
                            <div className="job-detail__company--information-item company-scale mb-4">
                                <div className="company-title flex items-center text-sm lg:text-base text-gray-600">
                                    <svg className="w-5 lg:w-6 h-5 lg:h-6 mr-2" fill="currentColor" viewBox="0 0 16 16">
                                        <path d="M5.99998 1.33334C4.25331 1.33334 2.83331 2.75334 2.83331 4.5C2.83331 6.21334 4.17331 7.6 5.91998 7.66C5.97331 7.65334 6.02665 7.65334 6.06665 7.66C6.07998 7.66 6.08665 7.66 6.09998 7.66C6.10665 7.66 6.10665 7.66 6.11331 7.66C7.81998 7.6 9.15998 6.21334 9.16665 4.5C9.16665 2.75334 7.74665 1.33334 5.99998 1.33334Z" fill="#7F878F" />
                                        <path d="M9.38664 9.43333C7.52664 8.19333 4.49331 8.19333 2.61997 9.43333C1.77331 10 1.30664 10.7667 1.30664 11.5867C1.30664 12.4067 1.77331 13.1667 2.61331 13.7267C3.54664 14.3533 4.77331 14.6667 5.99997 14.6667C7.22664 14.6667 8.45331 14.3533 9.38664 13.7267C10.2266 13.16 10.6933 12.4 10.6933 11.5733C10.6866 10.7533 10.2266 9.99333 9.38664 9.43333Z" fill="#7F878F" />
                                        <path d="M13.3267 4.89333C13.4333 6.18667 12.5133 7.32 11.24 7.47333C11.2333 7.47333 11.2333 7.47333 11.2267 7.47333H11.2067C11.1667 7.47333 11.1267 7.47333 11.0933 7.48667C10.4467 7.52 9.85334 7.31333 9.40668 6.93333C10.0933 6.32 10.4867 5.4 10.4067 4.4C10.36 3.86 10.1733 3.36667 9.89334 2.94667C10.1467 2.82 10.44 2.74 10.74 2.71333C12.0467 2.6 13.2133 3.57333 13.3267 4.89333Z" fill="#7F878F" />
                                        <path d="M14.66 11.06C14.6067 11.7067 14.1933 12.2667 13.5 12.6467C12.8333 13.0133 11.9933 13.1867 11.16 13.1667C11.64 12.7333 11.92 12.1933 11.9733 11.62C12.04 10.7933 11.6467 10 10.86 9.36667C10.4133 9.01333 9.89333 8.73333 9.32666 8.52667C10.8 8.1 12.6533 8.38667 13.7933 9.30667C14.4067 9.8 14.72 10.42 14.66 11.06Z" fill="#7F878F" />
                                    </svg>
                                    Quy mô:
                                </div>
                                <div className="company-value text-sm lg:text-base text-gray-800">25-99 nhân viên</div>
                            </div>
                            <div className="job-detail__company--information-item company-field mb-4">
                                <div className="company-title flex items-center text-sm lg:text-base text-gray-600">
                                    <svg className="w-5 lg:w-6 h-5 lg:h-6 mr-2" fill="currentColor" viewBox="0 0 24 24">
                                        <rect x="3" y="3" width="18" height="18" rx="2" fill="#7F878F" />
                                    </svg>
                                    Lĩnh vực:
                                </div>
                                <div className="company-value text-sm lg:text-base text-gray-800">Giáo dục / Đào tạo</div>
                            </div>
                            <div className="job-detail__company--information-item company-address">
                                <div className="company-title flex items-center text-sm lg:text-base text-gray-600">
                                    <svg className="w-5 lg:w-6 h-5 lg:h-6 mr-2" fill="currentColor" viewBox="0 0 16 16">
                                        <path d="M13.7467 5.63334C13.0467 2.55334 10.36 1.16667 8 1.16667C8 1.16667 8 1.16667 7.99334 1.16667C5.64 1.16667 2.94667 2.54667 2.24667 5.62667C1.46667 9.06667 3.57334 11.98 5.48 13.8133C6.18667 14.4933 7.09334 14.8333 8 14.8333C8.90667 14.8333 9.81334 14.4933 10.5133 13.8133C12.42 11.98 14.5267 9.07334 13.7467 5.63334ZM8 8.97334C6.84 8.97334 5.9 8.03334 5.9 6.87334C5.9 5.71334 6.84 4.77334 8 4.77334C9.16 4.77334 10.1 5.71334 10.1 6.87334C10.1 8.03334 9.16 8.97334 8 8.97334Z" fill="#7F878F" />
                                    </svg>
                                    Địa điểm:
                                </div>
                                <div className="company-value text-sm lg:text-base text-gray-800">Tòa C5 D'Capitale, Số 119 Trần Duy Hưng, Hà Nội</div>
                            </div>
                        </div>
                        <div className="job-detail__company--link mt-6">
                            <a href="https://www.topcv.vn/cong-ty/cong-ty-co-phan-rich-nguyen-academy/57563.html" className="text-base lg:text-lg text-green-600 hover:text-green-700 transition-colors flex items-center" target="_blank">
                                Xem trang công ty <svg className="w-5 lg:w-6 h-5 lg:h-6 ml-2" fill="currentColor" viewBox="0 0 24 24"><path d="M0 0h24v24H0z" fill="none" /><path d="M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z" /></svg>
                            </a>
                        </div>
                    </div>

                    {/* General Information */}
                    <div className="job-detail__box--right job-detail__body-right--item job-detail__body-right--box-general bg-white rounded-2xl shadow-xl p-6 lg:p-8">
                        <div className="box-title text-xl lg:text-2xl font-semibold text-gray-900 mb-6 border-b-2 border-gray-200 pb-3">Thông tin chung</div>
                        <div className="box-general-content space-y-6">
                            <div className="box-general-group flex items-center mb-4 lg:mb-6">
                                <div className="box-general-group-icon w-8 lg:w-10 h-8 lg:h-10 bg-green-500 rounded-full flex items-center justify-center mr-4 lg:mr-6">
                                    <svg className="w-5 lg:w-6 h-5 lg:h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M17.81 5.49V6.23L14.27 4.18C12.93 3.41 11.06 3.41 9.73 4.18L6.19 6.24V5.49C6.19 3.24 7.42 2 9.67 2H14.33C16.58 2 17.81 3.24 17.81 5.49Z" fill="white" />
                                        <path d="M17.84 7.96999L17.7 7.89999L16.34 7.11999L13.52 5.48999C12.66 4.98999 11.34 4.98999 10.48 5.48999L7.66 7.10999L6.3 7.90999L6.12 7.99999C4.37 9.17999 4.25 9.39999 4.25 11.29V15.81C4.25 17.7 4.37 17.92 6.16 19.13L10.48 21.62C10.91 21.88 11.45 21.99 12 21.99C12.54 21.99 13.09 21.87 13.52 21.62L17.88 19.1C19.64 17.92 19.75 17.71 19.75 15.81V11.29C19.75 9.39999 19.63 9.17999 17.84 7.96999ZM14.79 13.5L14.18 14.25C14.08 14.36 14.01 14.57 14.02 14.72L14.08 15.68C14.12 16.27 13.7 16.57 13.15 16.36L12.26 16C12.12 15.95 11.89 15.95 11.75 16L10.86 16.35C10.31 16.57 9.89 16.26 9.93 15.67L9.99 14.71C10 14.56 9.93 14.35 9.83 14.24L9.21 13.5C8.83 13.05 9 12.55 9.57 12.4L10.5 12.16C10.65 12.12 10.82 11.98 10.9 11.86L11.42 11.06C11.74 10.56 12.25 10.56 12.58 11.06L13.1 11.86C13.18 11.99 13.36 12.12 13.5 12.16L14.43 12.4C15 12.55 15.17 13.05 14.79 13.5Z" fill="white" />
                                    </svg>
                                </div>
                                <div className="box-general-group-info">
                                    <div className="box-general-group-info-title text-base lg:text-lg text-gray-600">Cấp bậc</div>
                                    <div className="box-general-group-info-value text-base lg:text-lg font-medium text-gray-800">{position}</div>
                                </div>
                            </div>
                            <div className="box-general-group flex items-center mb-4 lg:mb-6">
                                <div className="box-general-group-icon w-8 lg:w-10 h-8 lg:h-10 bg-purple-500 rounded-full flex items-center justify-center mr-4 lg:mr-6">
                                    <svg className="w-5 lg:w-6 h-5 lg:h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M9 2C6.38 2 4.25 4.13 4.25 6.75C4.25 9.32 6.26 11.4 8.88 11.49C8.96 11.48 9.04 11.48 9.1 11.49C9.12 11.49 9.13 11.49 9.15 11.49C9.16 11.49 9.16 11.49 9.17 11.49C11.73 11.4 13.74 9.32 13.75 6.75C13.75 4.13 11.62 2 9 2Z" fill="white" />
                                        <path d="M14.08 14.15C11.29 12.29 6.74002 12.29 3.93002 14.15C2.66002 15 1.96002 16.15 1.96002 17.38C1.96002 18.61 2.66002 19.75 3.92002 20.59C5.32002 21.53 7.16002 22 9.00002 22C10.84 22 12.68 21.53 14.08 20.59C15.34 19.74 16.04 18.6 16.04 17.36C16.03 16.13 15.34 14.99 14.08 14.15Z" fill="white" />
                                        <path d="M19.99 7.34001C20.15 9.28001 18.77 10.98 16.86 11.21C16.85 11.21 16.85 11.21 16.84 11.21H16.81C16.75 11.21 16.69 11.21 16.64 11.23C15.67 11.28 14.78 10.97 14.11 10.4C15.14 9.48001 15.73 8.10001 15.61 6.60001C15.54 5.79001 15.26 5.05001 14.84 4.42001C15.22 4.23001 15.66 4.11001 16.11 4.07001C18.07 3.90001 19.82 5.36001 19.99 7.34001Z" fill="white" />
                                        <path d="M21.99 16.59C21.91 17.56 21.29 18.4 20.25 18.97C19.25 19.52 17.99 19.78 16.74 19.75C17.46 19.1 17.88 18.29 17.96 17.43C18.06 16.19 17.47 15 16.29 14.05C15.62 13.52 14.84 13.1 13.99 12.79C16.2 12.15 18.98 12.58 20.69 13.96C21.61 14.7 22.08 15.63 21.99 16.59Z" fill="white" />
                                    </svg>
                                </div>
                                <div className="box-general-group-info">
                                    <div className="box-general-group-info-title text-base lg:text-lg text-gray-600">Học vấn</div>
                                    <div className="box-general-group-info-value text-base lg:text-lg font-medium text-gray-800">{education}</div>
                                </div>
                            </div>
                            <div className="box-general-group flex items-center mb-4 lg:mb-6">
                                <div className="box-general-group-icon w-8 lg:w-10 h-8 lg:h-10 bg-green-500 rounded-full flex items-center justify-center mr-4 lg:mr-6">
                                    <svg className="w-5 lg:w-6 h-5 lg:h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M9 2C6.38 2 4.25 4.13 4.25 6.75C4.25 9.32 6.26 11.4 8.88 11.49C8.96 11.48 9.04 11.48 9.1 11.49C9.12 11.49 9.13 11.49 9.15 11.49C9.16 11.49 9.16 11.49 9.17 11.49C11.73 11.4 13.74 9.32 13.75 6.75C13.75 4.13 11.62 2 9 2Z" fill="white" />
                                        <path d="M14.08 14.15C11.29 12.29 6.74002 12.29 3.93002 14.15C2.66002 15 1.96002 16.15 1.96002 17.38C1.96002 18.61 2.66002 19.75 3.92002 20.59C5.32002 21.53 7.16002 22 9.00002 22C10.84 22 12.68 21.53 14.08 20.59C15.34 19.74 16.04 18.6 16.04 17.36C16.03 16.13 15.34 14.99 14.08 14.15Z" fill="white" />
                                        <path d="M19.99 7.34001C20.15 9.28001 18.77 10.98 16.86 11.21C16.85 11.21 16.85 11.21 16.84 11.21H16.81C16.75 11.21 16.69 11.21 16.64 11.23C15.67 11.28 14.78 10.97 14.11 10.4C15.14 9.48001 15.73 8.10001 15.61 6.60001C15.54 5.79001 15.26 5.05001 14.84 4.42001C15.22 4.23001 15.66 4.11001 16.11 4.07001C18.07 3.90001 19.82 5.36001 19.99 7.34001Z" fill="white" />
                                        <path d="M21.99 16.59C21.91 17.56 21.29 18.4 20.25 18.97C19.25 19.52 17.99 19.78 16.74 19.75C17.46 19.1 17.88 18.29 17.96 17.43C18.06 16.19 17.47 15 16.29 14.05C15.62 13.52 14.84 13.1 13.99 12.79C16.2 12.15 18.98 12.58 20.69 13.96C21.61 14.7 22.08 15.63 21.99 16.59Z" fill="white" />
                                    </svg>
                                </div>
                                <div className="box-general-group-info">
                                    <div className="box-general-group-info-title text-base lg:text-lg text-gray-600">Số lượng tuyển</div>
                                    <div className="box-general-group-info-value text-base lg:text-lg font-medium text-gray-800">{quantity} người</div>
                                </div>
                            </div>
                            <div className="box-general-group flex items-center">
                                <div className="box-general-group-icon w-8 lg:w-10 h-8 lg:h-10 bg-purple-500 rounded-full flex items-center justify-center mr-4 lg:mr-6">
                                    <svg className="w-5 lg:w-6 h-5 lg:h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M21.09 6.98002C20.24 6.04002 18.82 5.57002 16.76 5.57002H16.52V5.53002C16.52 3.85002 16.52 1.77002 12.76 1.77002H11.24C7.47998 1.77002 7.47998 3.86002 7.47998 5.53002V5.58002H7.23998C5.16998 5.58002 3.75998 6.05002 2.90998 6.99002C1.91998 8.09002 1.94998 9.57002 2.04998 10.58L2.05998 10.65L2.13743 11.4633C2.1517 11.6131 2.23236 11.7484 2.35825 11.8307C2.59806 11.9877 2.9994 12.2464 3.23998 12.38C3.37998 12.47 3.52998 12.55 3.67998 12.63C5.38998 13.57 7.26998 14.2 9.17998 14.51C9.26998 15.45 9.67998 16.55 11.87 16.55C14.06 16.55 14.49 15.46 14.56 14.49C16.6 14.16 18.57 13.45 20.35 12.41C20.41 12.38 20.45 12.35 20.5 12.32C20.8967 12.0958 21.3083 11.8195 21.6834 11.5489C21.7965 11.4673 21.8687 11.3413 21.8841 11.2028L21.9 11.06L21.95 10.59C21.96 10.53 21.96 10.48 21.97 10.41C22.05 9.40002 22.03 8.02002 21.09 6.98002ZM13.09 13.83C13.09 14.89 13.09 15.05 11.86 15.05C10.63 15.05 10.63 14.86 10.63 13.84V12.58H13.09V13.83ZM8.90998 5.57002V5.53002C8.90998 3.83002 8.90998 3.20002 11.24 3.20002H12.76C15.09 3.20002 15.09 3.84002 15.09 5.53002V5.58002H8.90998V5.57002Z" fill="white" />
                                        <path d="M20.8735 13.7342C21.2271 13.5659 21.6344 13.8462 21.599 14.2362L21.24 18.19C21.03 20.19 20.21 22.23 15.81 22.23H8.19003C3.79003 22.23 2.97003 20.19 2.76003 18.2L2.41932 14.4522C2.38427 14.0667 2.78223 13.7868 3.13487 13.9463C4.27428 14.4618 6.37742 15.3764 7.6766 15.7167C7.8409 15.7597 7.9738 15.8773 8.04574 16.0312C8.65271 17.3293 9.96914 18.02 11.87 18.02C13.7521 18.02 15.0852 17.3027 15.6942 16.0014C15.7662 15.8474 15.8992 15.7299 16.0636 15.6866C17.4432 15.3236 19.6818 14.3013 20.8735 13.7342Z" fill="white" />
                                    </svg>
                                </div>
                                <div className="box-general-group-info">
                                    <div className="box-general-group-info-title text-base lg:text-lg text-gray-600">Hình thức làm việc</div>
                                    <div className="box-general-group-info-value text-base lg:text-lg font-medium text-gray-800">{type}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default JobDetails;