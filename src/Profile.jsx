import React, { useState } from 'react'
import axios from 'axios'

import { useEffect } from 'react';




function Profile() {

const[profile,setProfile]=useState(null);
const [followers,setFollowers]=useState([]);
const[Unfollowed,setUnfollowed]=useState(0);


useEffect(()=>{
    axios.get('http://localhost:3003/profile').
    then(data=>{setProfile(data.data);console.log(data)}).
    catch(err=>console.log(err))
    axios.get('http://localhost:3003/followers').
    then(data=>setFollowers(data.data)).
    catch(err=>console.log(err))

},[Unfollowed]);



function  HandleOnChange(e){
    setProfile(prev=>({
        ...prev,
        [e.target.name]:e.target.value
    }))
}

const handleUpdate=async()=>{
    axios.put('http://localhost:3003/profile',profile)
    .then(console.log("updated"))
    .catch(err=>console.log(err))
}
const handleUnfollow=async(id)=>{
     axios.delete(`http://localhost:3003/followers/${id}`)
     .then(alert("Unfollowed"))
     .then(setUnfollowed(!Unfollowed))
     .catch(err=>console.log(err))
}

  return (
    <div className='m-5'>
        {profile ?(
            <div>
                <img src={profile.profilePic} className="profile rounded-circle"alt=''></img>
                <h5>{profile.username}</h5>
                <input type='text' name="username" value={profile.username} className='form-control my-4'onChange={ HandleOnChange}/>
                 <input type='text' name="profilePic" value={profile.profilePic} className='form-control' onChange={ HandleOnChange}/>
                <button className='btn btn-primary m-4' onClick={handleUpdate}>
                    Update
                </button>
         </div>
        ):(
            <div>
                Loading
                </div>
        )}

        {followers.length>0?(
            followers.map(follower=>(
                <div key={follower.id} className='d-flex my-3'>
                    {follower.username}
                    <button className='btn btn-primary ms-auto 'onClick={()=>{handleUnfollow(follower.id)}}>UnFollow</button>
                    </div>
            ))
        ):(
            <div>
                Loading Followers
                </div>
        )}
    </div>
  )
}

export default Profile