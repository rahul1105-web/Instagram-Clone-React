import React from 'react'
import { useNavigate } from 'react-router-dom'

function Sidebar() {

  const navigate = useNavigate ();

  return (
    <div className = "m-3 position-fixed">
    <div className = "d-flex flex-column gap-6">
        <img className = "logo-txt" src="src\assets\instagram-wordmark-logo-icon-ig-app-transparent-background-premium-social-media-design-for-digital-download-free-png.webp" alt="" />
        <div className="bi bi-house">Home</div>
        <div className="bi bi-search-heart">Search</div>
        <div className="bi bi-compass">Explore</div>
        <div className="bi bi-play-btn">Reels</div>
        <div className="bi bi-chat-left-heart">Message</div>
        <div className="bi bi-bell">Notifications</div>
        <div className="bi bi-patch-plus">Create</div>
        <div onClick ={()=>navigate('/profile')} className="bi bi-person">Profile</div>
    </div>

    <div className = "position-fixed bottom-0 d-flex flex-column gap-6 mb-3">
        <div className="bi bi-threads">Threads</div>
        <div className="bi bi-list">More</div>
    </div>
    </div>
  )
}

// npx json-server --watch db/db.json --port 3000

export default Sidebar