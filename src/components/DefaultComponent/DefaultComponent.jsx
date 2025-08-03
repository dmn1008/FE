import React from 'react';
import HeaderComponent from '../HeaderComponent/HeaderComponent';
import Footer from '../Footer/Footer'; // ✅ Thêm dòng này

const DefaultComponent = ({ children }) => {
    return (
        <>
            <HeaderComponent />
            <main>{children}</main>
            <Footer /> {/* ✅ Footer nằm cuối */}
        </>
    );
};

export default DefaultComponent;
