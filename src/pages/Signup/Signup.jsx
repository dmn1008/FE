import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { userLoginApi, userSignupApi } from "../../redux/slides/userSlice";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash, FaCamera } from "react-icons/fa"; // Thêm FaCamera

const Signup = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false); // State để hiện/ẩn mật khẩu

    const formik = useFormik({
        initialValues: {
            fullName: "",
            email: "",
            password: "",
            profilePicture: null,
            role: "jobSeeker", // Giá trị mặc định là "jobSeeker"
        },
        validationSchema: Yup.object({
            fullName: Yup.string().required("Vui lòng nhập họ và tên"),
            email: Yup.string().required("Vui lòng nhập email").email("Email không hợp lệ"),
            password: Yup.string().required("Vui lòng nhập mật khẩu").min(6, "Mật khẩu phải có ít nhất 6 ký tự"),
            profilePicture: Yup.mixed().nullable(), // Cho phép null vì là tùy chọn
        }),
        onSubmit: async (values) => {
            const formData = new FormData();
            formData.append("fullName", values.fullName);
            formData.append("email", values.email);
            formData.append("password", values.password);
            formData.append("role", values.role);
            if (values.profilePicture) {
                formData.append("profilePicture", values.profilePicture);
            }

            const response = await dispatch(userSignupApi(formData));
            if (response.payload.status === 200) {
                await dispatch(userLoginApi({ email: values.email, password: values.password }));
                toast.success("Đăng ký thành công!");
                navigate("/home");
            } else {
                toast.error("Đăng ký thất bại!");
            }
        },
    });

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    return (
        <section className="bg-gray-100 flex items-center justify-center min-h-screen">
            <div className="bg-white p-12 rounded-lg shadow-md w-full max-w-2xl">
                <h2 className="text-4xl font-bold mb-8 text-center text-gray-800">Tạo Tài Khoản</h2>
                <p className="text-center text-gray-600 mb-8 text-xl">Tham gia cùng hàng ngàn người tìm việc để tìm kiếm cơ hội mơ ước</p>
                <form onSubmit={formik.handleSubmit} encType="multipart/form-data" className="space-y-6">
                    <div>
                        <label htmlFor="fullName" className="block text-2xl font-medium text-gray-700">
                            Họ và Tên *
                        </label>
                        <input
                            type="text"
                            id="fullName"
                            name="fullName"
                            placeholder="Nhập họ và tên của bạn"
                            value={formik.values.fullName}
                            onChange={formik.handleChange}
                            className="mt-3 block w-full px-5 py-4 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-xl"
                        />
                        {formik.errors.fullName && formik.touched.fullName && (
                            <p className="text-red-500 text-xl mt-3">{formik.errors.fullName}</p>
                        )}
                    </div>
                    <div>
                        <label htmlFor="email" className="block text-2xl font-medium text-gray-700 flex items-center">
                            <FaEnvelope className="mr-3 text-indigo-600" /> Địa Chỉ Email *
                        </label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Nhập email của bạn"
                            value={formik.values.email}
                            onChange={formik.handleChange}
                            className="mt-3 block w-full px-5 py-4 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-xl"
                        />
                        {formik.errors.email && formik.touched.email && (
                            <p className="text-red-500 text-xl mt-3">{formik.errors.email}</p>
                        )}
                    </div>
                    <div>
                        <label htmlFor="password" className="block text-2xl font-medium text-gray-700 flex items-center">
                            <FaLock className="mr-3 text-indigo-600" /> Mật Khẩu *
                        </label>
                        <div className="relative">
                            <input
                                type={showPassword ? "text" : "password"}
                                id="password"
                                name="password"
                                placeholder="Tạo mật khẩu mạnh"
                                value={formik.values.password}
                                onChange={formik.handleChange}
                                className="mt-3 block w-full px-5 py-4 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-xl pr-16"
                            />
                            <span
                                className="absolute right-4 top-1/2 transform -translate-y-1/2 cursor-pointer text-xl text-gray-600 hover:text-indigo-600"
                                onClick={togglePasswordVisibility}
                            >
                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                            </span>
                        </div>
                        {formik.errors.password && formik.touched.password && (
                            <p className="text-red-500 text-xl mt-3">{formik.errors.password}</p>
                        )}
                    </div>
                    <div>
                        <label htmlFor="profilePicture" className="block text-2xl font-medium text-gray-700 flex items-center">
                            <FaCamera className="mr-3 text-indigo-600" /> Ảnh Đại Diện (Tùy Chọn)
                        </label>
                        <input
                            type="file"
                            id="profilePicture"
                            name="profilePicture"
                            accept="image/*"
                            onChange={(event) => formik.setFieldValue("profilePicture", event.currentTarget.files[0])}
                            className="mt-3 block w-full px-5 py-4 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-xl"
                        />
                    </div>
                    <div>
                        <label className="block text-2xl font-medium text-gray-700">Tôi Là *</label>
                        <div className="mt-4 flex space-x-8">
                            <label className="inline-flex items-center">
                                <input
                                    type="radio"
                                    name="role"
                                    value="jobSeeker"
                                    checked={formik.values.role === "jobSeeker"}
                                    onChange={formik.handleChange}
                                    className="form-radio h-6 w-6 text-indigo-600 focus:ring-indigo-500"
                                />
                                <span className="ml-4 text-xl text-gray-700">Người Tìm Việc</span>
                            </label>
                            <label className="inline-flex items-center">
                                <input
                                    type="radio"
                                    name="role"
                                    value="employer"
                                    checked={formik.values.role === "employer"}
                                    onChange={formik.handleChange}
                                    className="form-radio h-6 w-6 text-indigo-600 focus:ring-indigo-500"
                                />
                                <span className="ml-4 text-xl text-gray-700">Nhà Tuyển Dụng</span>
                            </label>
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-indigo-600 text-white py-4 px-8 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 text-2xl"
                    >
                        Tạo Tài Khoản
                    </button>
                    <p className="mt-6 text-center text-xl text-gray-600">
                        Đã có tài khoản? <Link to="/login" className="text-indigo-600 hover:text-indigo-800">Đăng nhập</Link>
                    </p>
                </form>
            </div>
        </section>
    );
};

export default Signup;