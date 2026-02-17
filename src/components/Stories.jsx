import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { data } from '../data/data';

function Stories() {
    const [stories, setStories] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        setStories(data.story);
    }, []);

    const tot = stories.length;

    return (
        <div className='story d-flex overflow-auto'>
            {stories.length > 0 ? (
                stories.map((story) => (
                    <div
                        key={story.id}
                        className='mx-2 text-center cursor-pointer'
                        onClick={() => { navigate(`/story/${story.id}/${tot}`) }}
                        style={{ cursor: 'pointer' }}
                    >
                        <div className='gradient-border p-1 rounded-circle'>
                            <img
                                src={story.user.profile_pic}
                                alt="dp"
                                className='story-dp rounded-circle'
                                style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                            />
                        </div>
                        <p className='text-truncate small mt-1' style={{ width: "60px" }}>
                            {story.user.username}
                        </p>
                    </div>
                ))
            ) : (
                <p>Loading...</p>
            )}
        </div>
    );
}

export default Stories;
