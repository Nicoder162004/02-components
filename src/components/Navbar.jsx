import React from 'react'

const Navbar = () => {
  return (
    <div>
      <div className="nav">
        <div className="logo">
            <img src="https://ik.imagekit.io/sheryians/light-logo_lNzGXRRlQ.png" alt="sheryians" />
        </div>
        <div className="menu-list">
            <li><a href="">Home</a></li>
            <li><a href="">Courses</a></li>
            <li><a href="">Kodr 3.0</a></li>
            <li><a href="">Kodex</a></li>
            <li><a href="">Request Callback</a></li>
        </div>
        <div className="button">
            <button type="submit">Sign In</button>
        </div>
      </div>
    </div>
  )
}

export default Navbar
