import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { data } from '../data/data';

function ViewStory() {
    const { id, tot } = useParams();
    const [story, setStory] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const foundStory = data.story.find(s => s.id === id);
        setStory(foundStory);
    }, [id]);

    useEffect(() => {
        if (id > tot || id <= 0) {
            navigate('/');
        }
    }, [id, tot, navigate]);

    return (
        <div className='vh-100 bg-black d-flex justify-content-center align-items-center'>
            {story ? (
                <div className='d-flex justify-content-center align-items-center gap-3'>
                    <Link to={`/story/${Number(id) - 1}/${tot}`} className='text-white fs-1'>
                        <i className="bi bi-arrow-left-circle-fill"></i>
                    </Link>

                    <div className='position-relative' style={{ maxHeight: '90vh' }}>
                        <img
                            src={story.image}
                            alt="story"
                            style={{ maxHeight: '90vh', maxWidth: '100%', objectFit: 'contain' }}
                        />
                        {story.caption && (
                            <div className='position-absolute bottom-0 start-0 w-100 p-3 bg-dark bg-opacity-50 text-white text-center'>
                                {story.caption}
                            </div>
                        )}
                    </div>

                    <Link to={`/story/${Number(id) + 1}/${tot}`} className='text-white fs-1'>
                        <i className="bi bi-arrow-right-circle-fill"></i>
                    </Link>
                </div>
            ) : (
                <div className='text-white'>Loading...</div>
            )}

            <button
                className='position-absolute top-0 end-0 m-4 btn btn-link text-white fs-1'
                onClick={() => navigate('/')}
            >
                <i className="bi bi-x"></i>
            </button>
        </div>
    );
}

export default ViewStory;
