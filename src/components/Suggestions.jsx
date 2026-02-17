import React, { useEffect, useState } from 'react';
import { data } from '../data/data';

function Suggestions() {
    const [profile, setProfile] = useState(null);
    const [suggestions, setSuggestions] = useState([]);

    useEffect(() => {
        setProfile(data.profile);
        setSuggestions(data.suggestions);
    }, []);

    const handleFollow = (username) => {
        alert(`Followed ${username}`);
    };

    return (
        <div className='d-none d-lg-block'>
            <div className='suggestions w-100 mt-4 ms-4' style={{ maxWidth: '300px' }}>
                {profile ? (
                    <div className='d-flex align-items-center mb-4'>
                        <img
                            className="dp rounded-circle me-3"
                            src={profile.profile_pic}
                            alt="Profile-pic"
                            style={{ width: '50px', height: '50px' }}
                        />
                        <div>
                            <h6 className='m-0'>{profile.username}</h6>
                            <small className='text-muted'>Original</small>
                        </div>
                        <small className='ms-auto text-primary fw-bold' style={{ cursor: 'pointer' }}>Switch</small>
                    </div>
                ) : (
                    <p>Loading...</p>
                )}

                <div className='d-flex justify-content-between mb-3'>
                    <span className='text-muted fw-bold'>Suggested For You</span>
                    <span className='fw-bold' style={{ cursor: 'pointer' }}>See All</span>
                </div>

                {suggestions.length > 0 ? (
                    <div>
                        {suggestions.map((suggestion) => (
                            <div key={suggestion.id} className='d-flex align-items-center mb-3'>
                                <img
                                    className="dp rounded-circle me-3"
                                    src={suggestion.profile_pic}
                                    alt="Profile-pic"
                                    style={{ width: '35px', height: '35px' }}
                                />
                                <div>
                                    <h6 className='m-0 small'>{suggestion.username}</h6>
                                    <small className='text-muted x-small'>Suggested for you</small>
                                </div>
                                <a
                                    className='text-primary ms-auto small fw-bold text-decoration-none'
                                    style={{ cursor: 'pointer' }}
                                    onClick={() => handleFollow(suggestion.username)}
                                >
                                    Follow
                                </a>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div>Loading suggestions...</div>
                )}

                <div className='mt-4 text-muted x-small'>
                    <small>© 2025 INSTAGRAM CLONE FROM METADATA</small>
                </div>
            </div>
        </div>
    );
}

export default Suggestions;
