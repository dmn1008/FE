import React, { useState } from "react";
import { useFormik } from "formik";
import { toast } from "react-toastify";
import { Col, Container, Form, FormGroup, Row } from "reactstrap";
import * as Yup from "yup";
import "./login.css";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { userLoginApi } from "../../redux/slides/userSlice";
import { FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa"; // Thêm icon con mắt

const LoginPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false); // State để hiện/ẩn mật khẩu

    const formik = useFormik({
        initialValues: {
            email: "",
            password: "",
        },
        validationSchema: Yup.object({
            email: Yup.string()
                .required()
                .min(4)
                .matches(/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/),
            password: Yup.string().required(),
        }),
    });
    const handleSubmit = (e) => {
        e.preventDefault();
        let data = undefined;
        formik.values.email && formik.values.password
            ? formik.errors.email || formik.errors.password
                ? toast.error("Email hoặc password không hợp lệ!")
                : (data = formik.values)
            : toast.error("Email hoặc password không hợp lệ!");
        const fetchLoginApi = async () => {
            const respon = await dispatch(userLoginApi(data));
            if (respon.payload.status !== 200) {
                toast.error(
                    "Đăng nhập thất bại! Vui lòng kiểm tra email hoặc mật khẩu."
                );
            } else {
                localStorage.setItem("user", JSON.stringify(respon.payload.data[0]));
                navigate("/home");
                toast.success("Đăng nhập thành công!");
                window.location.reload(true);
            }
        };

        if (data !== undefined) fetchLoginApi();
    };

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    };

    return (
        <>
            <Helmet>
                <title>Đăng nhập</title>
            </Helmet>

            <section className="bg-gray-100 flex items-center justify-center min-h-screen">
                <div className="bg-white p-20 rounded-lg shadow-md w-full max-w-4xl">
                    <h2 className="text-5xl font-bold mb-6 text-center text-gray-800">Đăng Nhập</h2>
                    <p className="text-center text-gray-600 mb-12 text-2xl">
                        Chào mừng bạn đã quay trở lại. Cùng xây dựng một hồ sơ nổi bật và nhận được các cơ hội sự nghiệp lý tưởng
                    </p>
                    <Form className="space-y-10" onSubmit={handleSubmit}>
                        <FormGroup>
                            <label htmlFor="email" className="block text-3xl font-medium text-gray-700 flex items-center">
                                <FaEnvelope className="mr-3 text-indigo-600" /> Địa Chỉ Email *
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formik.values.email}
                                onChange={formik.handleChange}
                                placeholder="Nhập email của bạn"
                                className="mt-4 block w-full px-8 py-6 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-2xl"
                            />
                            {formik.errors.email && (
                                <p className="text-red-500 text-2xl mt-4">{formik.errors.email}</p>
                            )}
                        </FormGroup>
                        <FormGroup>
                            <label htmlFor="password" className="block text-3xl font-medium text-gray-700 flex items-center">
                                <FaLock className="mr-3 text-indigo-600" /> Mật Khẩu *
                            </label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    id="password"
                                    name="password"
                                    value={formik.values.password}
                                    onChange={formik.handleChange}
                                    placeholder="Nhập mật khẩu của bạn"
                                    className="mt-4 block w-full px-8 py-6 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 text-2xl pr-16"
                                />
                                <span
                                    className="absolute right-4 top-1/2 transform -translate-y-1/2 cursor-pointer text-2xl text-gray-600 hover:text-indigo-600"
                                    onClick={togglePasswordVisibility}
                                >
                                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                                </span>
                            </div>
                            {formik.errors.password && (
                                <p className="text-red-500 text-2xl mt-4">{formik.errors.password}</p>
                            )}
                        </FormGroup>
                        <button
                            type="submit"
                            className="w-full bg-indigo-600 text-white py-6 px-12 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 text-3xl"
                        >
                            Đăng Nhập
                        </button>
                        <p className="mt-10 text-center text-2xl text-gray-600">
                            Chưa có tài khoản? <Link to="/signup" className="text-indigo-600 hover:text-indigo-800">Đăng ký</Link>
                        </p>
                    </Form>
                </div>
            </section>
        </>
    );
};

export default LoginPage;