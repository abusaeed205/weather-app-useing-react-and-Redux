import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../Components/share/Navbar/Navbar';
import Footer from '../Components/share/Footer/Footer';

const Layout = () => {
    return (
        <div>
            {/* navbar  */}
            <Navbar></Navbar>
            <div>
                <Outlet></Outlet>
            </div>
            {/* footer */}
            <Footer></Footer>

        </div>
    );
};

export default Layout;