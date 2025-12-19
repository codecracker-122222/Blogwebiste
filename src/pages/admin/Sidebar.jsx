import React from 'react'
import { NavLink } from 'react-router-dom'
import { assets } from '../../assets/assets'

const Sidebar = () => {
  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 py-3.5 px-6 cursor-pointer ${
      isActive ? 'bg-primary/10 border-r-4 border-primary' : ''
    }`

  return (
    <div className="w-64 flex-shrink-0 border-r border-gray-200 pt-6">
      <NavLink end to="/admin" className={linkClass}>
        <img src={assets.home_icon} alt="Dashboard" className="w-5" />
        <p>Dashboard</p>
      </NavLink>

      <NavLink to="/admin/addBlog" className={linkClass}>
        <img src={assets.add_icon} alt="Add Blog" className="w-5" />
        <p>Add Blogs</p>
      </NavLink>

      <NavLink to="/admin/listBlog" className={linkClass}>
        <img src={assets.list_icon} alt="Blog List" className="w-5" />
        <p>Blog List</p>
      </NavLink>

      <NavLink to="/admin/comments" className={linkClass}>
        <img src={assets.comment_icon} alt="Comments" className="w-5" />
        <p>Comments</p>
      </NavLink>
    </div>
  )
}

export default Sidebar
