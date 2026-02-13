import React, { useEffect, useState } from 'react'
import axios, { Axios } from 'axios'
import { useNavigate } from 'react-router-dom'

function Profile() {

    const [profile,setProfile]=useState(null);
    const [followers,setFollowers]=useState([]);
    const [unfollwed,setUnfollowed]=useState(0);
    const navigate = useNavigate();
    useEffect(()=>{
        axios.get('http://localhost:3000/profile')
        .then(data=>setProfile(data.data))
        .catch(err=>console.log(err))
    
        axios.get('http://localhost:3000/followers')
        .then(data => setFollowers(data.data))
        .catch(err=>console.log(err))
    },[unfollwed])

    function HandleOnChange(e){
            setProfile(prev=>({
                ...prev,
                [e.target.name]: e.target.value
            }))
    }

    const handleUnfollow = async (id) => {
        axios.delete(`http://localhost:3000/followers/${id}`)
        .then(alert('unfollowed'))
        .then(setUnfollowed(!unfollwed))
        .catch(err=>console.log(err))
    }


    const handleUpdate = async ()=>{
        axios.put('http://localhost:3000/profile',profile)
        .then(console.log('updated'))
        .catch(err=>console.log(err))
    }

    return (
        <div className='m-5'>
            {profile ? (
                <div>
                    <img src={profile.profile_pic} alt="profilepic" className='profile rounded-circle' />
                    <h5>{profile.username}</h5>
                    <button onClick={()=>{navigate('/')}} className='btn btn-primary'>home</button>
                    <input type="text" 
                            value={profile.username}
                            name='username'
                            className='form-control my-4'
                            onChange={HandleOnChange}
                    />
                    <input type="text" 
                            value={profile.profile_pic}
                            name='profile_pic'
                            className='form-control'
                            onChange={HandleOnChange}
                    />
                    <button className='btn btn-primary my-4' onClick={handleUpdate}>Update</button>

                </div>
            ):(
                <div>Loading Profile</div>
            )}

            {followers.length > 0 ? (
                followers.map(follower => (
                    <div className='d-flex my-2' key={follower.id}>
                        {follower.username}
                        <button className='btn btn-secondary ms-auto' onClick={()=>{
                            handleUnfollow(follower.id)
                        }}>Unfollow</button>
                    </div>
                ))
            ):(
                <div>Loading followers</div>
            ) }
        </div>
    )
}

export default Profile