import { Outlet} from 'react-router-dom';
import Navbar from '../common/Navbar';
import Sidebar from '../common/Sidebar';
import React from 'react';

const layout = () => {
    return (
        <div className="layout">
              <Navbar/>
              <div className="main-container">
                    <Sidebar/>
                    <main className="main-content">
                        <div className="container">
                           <Outlet/>
                        </div>
                    </main>
              </div>
        </div>
    )
}

export default layout;