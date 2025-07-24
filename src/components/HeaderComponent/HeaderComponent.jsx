import { Col, Input } from 'antd';
import React from 'react';
import {
    AccountHeader,
    TextHeader,
    WapperHeader,
    ButtonSignUp,
    ButtonSignIn,
    NavLink
} from './style';

const { Search } = Input;

const HeaderComponent = () => {
    return (
        <div>
            <WapperHeader justify="space-between" align="middle">
                <Col span={6}>
                    <TextHeader>Tìm Việc Thật Dễ</TextHeader>
                </Col>
                <Col span={12}>
                    <div style={{ display: 'flex', gap: '24px', alignItems: 'center', paddingLeft: '20px' }}>
                        <NavLink href="#">Tìm việc làm</NavLink>
                        <NavLink href="#">Công Ty</NavLink>

                    </div>
                </Col>
                <Col span={6}>
                    <AccountHeader>
                        <ButtonSignUp>Đăng ký</ButtonSignUp>
                        <ButtonSignIn>Đăng nhập</ButtonSignIn>
                    </AccountHeader>
                </Col>
            </WapperHeader>
        </div>
    );
};

export default HeaderComponent;