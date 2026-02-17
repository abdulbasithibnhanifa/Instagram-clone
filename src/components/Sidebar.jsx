import React from 'react';
import instaText from '../assets/insta-text.png';
import { useNavigate } from 'react-router-dom';

function Sidebar() {
    const navigate = useNavigate();

    return (
        <div className='m-3 position-fixed d-none d-md-block' style={{ width: '250px' }}>
            <div className='d-flex flex-column gap-4'>
                <img
                    className="logo-text mb-4"
                    src={instaText}
                    alt="Instagram logo"
                    style={{ width: '120px' }}
                />
                <div className='d-flex align-items-center gap-3 fs-5 pointer'>
                    <i className="bi bi-house-door-fill"></i> Home
                </div>
                <div className='d-flex align-items-center gap-3 fs-5 pointer'>
                    <i className="bi bi-search"></i> Search
                </div>
                <div className='d-flex align-items-center gap-3 fs-5 pointer'>
                    <i className="bi bi-compass"></i> Explore
                </div>
                <div className='d-flex align-items-center gap-3 fs-5 pointer'>
                    <i className="bi bi-file-play"></i> Reels
                </div>
                <div className='d-flex align-items-center gap-3 fs-5 pointer'>
                    <i className="bi bi-send"></i> Messages
                </div>
                <div className='d-flex align-items-center gap-3 fs-5 pointer'>
                    <i className="bi bi-heart"></i> Notifications
                </div>
                <div className='d-flex align-items-center gap-3 fs-5 pointer'>
                    <i className="bi bi-plus-square"></i> Create
                </div>
                <div
                    className='d-flex align-items-center gap-3 fs-5 pointer'
                    onClick={() => { navigate('/profile') }}
                    style={{ cursor: 'pointer' }}
                >
                    <i className="bi bi-person-circle"></i> Profile
                </div>
            </div>
            <div className='position-fixed bottom-0 d-flex flex-column gap-3 mb-4'>
                <div className='d-flex align-items-center gap-3 fs-5 pointer'>
                    <i className="bi bi-threads"></i> Threads
                </div>
                <div className='d-flex align-items-center gap-3 fs-5 pointer'>
                    <i className="bi bi-list"></i> More
                </div>
            </div>
        </div>
    );
}

export default Sidebar;
