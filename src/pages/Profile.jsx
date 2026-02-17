import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { data } from '../data/data';

function Profile() {
    const [profile, setProfile] = useState(null);
    const [followers, setFollowers] = useState([]);
    const navigate = useNavigate();

    // Local state to simulate updates
    const [editableProfile, setEditableProfile] = useState({ username: '', profile_pic: '' });

    useEffect(() => {
        setProfile(data.profile);
        setFollowers(data.followers);
        setEditableProfile(data.profile);
    }, []);

    function HandleOnChange(e) {
        setEditableProfile(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    }

    const handleUpdate = () => {
        setProfile(editableProfile);
        alert('Profile updated (simulated)');
    };

    const handleUnfollow = (id) => {
        setFollowers(prev => prev.filter(f => f.id !== id));
        alert('Unfollowed (simulated)');
    };

    return (
        <div className='container py-5'>
            {profile ? (
                <div className='row justify-content-center'>
                    <div className='col-md-8'>
                        <div className='d-flex align-items-center mb-5 gap-4'>
                            <img
                                src={editableProfile.profile_pic || profile.profile_pic}
                                alt="profilepic"
                                className='rounded-circle border'
                                style={{ width: '150px', height: '150px', objectFit: 'cover' }}
                            />
                            <div>
                                <h2 className='mb-3'>{editableProfile.username || profile.username}</h2>
                                <div className='d-flex gap-3 mb-3'>
                                    <button className='btn btn-light border fw-bold'>Edit Profile</button>
                                    <button className='btn btn-light border fw-bold'>View Archive</button>
                                </div>
                                <div className='d-flex gap-4'>
                                    <span><b>0</b> posts</span>
                                    <span><b>{followers.length}</b> followers</span>
                                    <span><b>0</b> following</span>
                                </div>
                            </div>
                        </div>

                        <hr />

                        <div className='my-4'>
                            <h4>Edit Profile (Simulation)</h4>
                            <div className='mb-3'>
                                <label className='form-label'>Username</label>
                                <input
                                    type="text"
                                    value={editableProfile.username}
                                    name='username'
                                    className='form-control'
                                    onChange={HandleOnChange}
                                />
                            </div>
                            <div className='mb-3'>
                                <label className='form-label'>Profile Picture URL</label>
                                <input
                                    type="text"
                                    value={editableProfile.profile_pic}
                                    name='profile_pic'
                                    className='form-control'
                                    onChange={HandleOnChange}
                                />
                            </div>
                            <button className='btn btn-primary' onClick={handleUpdate}>Update Profile</button>
                            <button onClick={() => { navigate('/') }} className='btn btn-outline-secondary ms-2'>Go Home</button>
                        </div>

                        <div className='my-4'>
                            <h4>Followers</h4>
                            {followers.length > 0 ? (
                                <ul className='list-group'>
                                    {followers.map(follower => (
                                        <li className='list-group-item d-flex justify-content-between align-items-center' key={follower.id}>
                                            {follower.username}
                                            <button
                                                className='btn btn-sm btn-outline-danger'
                                                onClick={() => handleUnfollow(follower.id)}
                                            >
                                                Unfollow
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p>No followers yet.</p>
                            )}
                        </div>
                    </div>
                </div>
            ) : (
                <div className='text-center'>Loading Profile...</div>
            )}
        </div>
    );
}

export default Profile;
