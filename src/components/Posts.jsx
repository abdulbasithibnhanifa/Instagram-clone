import React, { useState, useEffect } from 'react';
import { data } from '../data/data';

function Posts() {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        setPosts(data.posts);
    }, []);

    return (
        <div className='d-flex justify-content-center'>
            {posts.length > 0 ? (
                <div>
                    {posts.map((post) => (
                        <div className='my-3' key={post.id}>
                            <div className='d-flex align-items-center mb-2'>
                                <img
                                    className="dp rounded-circle me-2"
                                    src={post.user.profile_pic}
                                    alt="Profile-pic"
                                    style={{ width: '40px', height: '40px', objectFit: 'cover' }}
                                />
                                <h5 className='m-0'>{post.user.username}</h5>
                            </div>
                            <img className="image w-100 rounded" src={post.image} alt="post-img" />
                            <div className='d-flex gap-3 fs-4 my-2'>
                                <i className="bi bi-heart"></i>
                                <i className="bi bi-chat"></i>
                                <i className="bi bi-send"></i>
                            </div>
                            <div>
                                <b>{post.likes} Likes</b>
                            </div>
                            <p>
                                <b>{post.user.username}</b> {post.caption}
                            </p>
                        </div>
                    ))}
                </div>
            ) : (
                <div>Loading posts...</div>
            )}
        </div>
    );
}

export default Posts;
