import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';


const Sidebar = () => {
    const {isAdmin} = useAuth();

    const menuItems = [
        { path : '/' , label : 'Dashboard' , icon : '🏠' },
        { path : '/products' , label : 'Products' , icon : '📦' },
        { path : '/payments' , label : 'Payments' , icon : '💳' },
        { path : '/orders' , label : 'Orders' , icon : '🛒' },
        { path: '/profile', label: 'My Profile', icon: '👤' },
    ];

    if(isAdmin){
        menuItems.push(
            { path : '/clients' , label : 'Clients' , icon : '🧑‍🤝‍🧑' },
            { path : '/promo-codes' , label : 'Promo Codes' , icon : '🏷️' },
        )
    }

    return(
        <aside className="sidebar">
            <ul className="sidebar-menu">
                 {menuItems.map((item) => (
                    <li key={item.path}>
                        <NavLink to = {item.path} className={({isActive}) => `sidebar-link ${isActive ? 'active' : ''}`}>
                           <span className="sidebar-icon">{item.icon}</span>
                           <span className="sidebar-label">{item.label}</span>
                           <span></span>
                        </NavLink>
                    </li>
                 ))}
            </ul>
        </aside>
    );

}

export default Sidebar;