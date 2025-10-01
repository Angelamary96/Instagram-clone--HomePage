import React, { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'

function ViewStory() {

const {id,tot}=useParams();
const navigate=useNavigate();
const [story, setStory] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3003/story/${id}`)
      .then((res) => res.json())
      .then((data) => setStory(data))
      .catch((err) => console.error("Error fetching story:", err));
  }, [id]);

if(id>tot || id<=0){
navigate('/');
}


  return (
    <div className="story">
      {story ? (
       <div className='d-flex justify-content-center align-items-center'>
       <Link to={`http://localhost:5173/story/${Number(id)-1}/${tot}`}> <i class="bi bi-arrow-left-circle-fill"></i></Link>
       <img className="vh-100"src={story.storyImage} alt=""></img>
     <Link to={`http://localhost:5173/story/${Number(id)+1}/${tot}`}> <i class="bi bi-arrow-right-circle-fill"></i></Link>
        </div>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}

export default ViewStory

