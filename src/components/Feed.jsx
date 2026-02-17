import React from 'react';
import Stories from './Stories';
import Posts from './Posts';

function Feed() {
    return (
        <div className='d-flex flex-column align-items-center'>
            <div className='w-100 mb-4' style={{ maxWidth: '600px' }}>
                <Stories />
            </div>
            <div className='w-100' style={{ maxWidth: '500px' }}>
                <Posts />
            </div>
        </div>
    );
}

export default Feed;
