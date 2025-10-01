import React, { useEffect, useState } from 'react'
import axios from 'axios';

function Suggestions() {
const[profile,setProfile]=useState(null);
const[suggestions,setSuggestions]=useState([]);


useEffect(()=>{
  fetch("http://localhost:3003/profile").
  then(data=>data.json()).
  then(data=>setProfile(data)).
  catch(err=>console.data(err))

  fetch("http://localhost:3003/suggestions").
  then(data=>data.json()).
  then(data=>setSuggestions(data)).
  catch(err=>console.data(err))

},[]);

const handleFollow=async(id,username)=>{
    (axios.post("http://localhost:3003/followers",{"id":id,"username":username})).
    then(alert("Followed")).
    catch(err=>console.data(data))
}






















  return (
    <div>
      <div className='suggestions w-75 m-4'>
           {profile ?
       <div className="d-flex">
                         <img className=" dp rounded-circle"src={profile.profilePic} alt='profile-pic'/> 
                        <h5>{profile.username}</h5>
                        <small className="ms-auto text-primary">Switch</small>
        </div>
        :<p>Loading</p>}
        <div className='d-flex sugges-blk' >
         <p>Suggested for you</p>
         <b className='ms-auto'>See all</b>
        </div>
        {suggestions.length>0?(
            <div> 
                {suggestions.map((suggestion)=>(
                    <div  key={suggestion.userId}>
                       <div className="d-flex suggestion-blk">
                         <img className=" dp rounded-circle"src={suggestion.profilePic} alt='profile-pic'/> 
                        <h5>{suggestion.username}</h5>
                      <a className='text-primary ms-auto' onClick={()=>{handleFollow(suggestion.id,suggestion.username)}}>
                        Follow </a>
                        </div>
                     
                        
                           
                    </div>
                   

                ))}
            </div>
        ):(
            <div>
                Loading  
            </div>
        )}
      </div>
     
       

    </div>
  )
}

export default Suggestions