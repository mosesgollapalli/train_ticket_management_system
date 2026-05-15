import React from 'react'
import UserNavbar from './UserNavbar'
import { Outlet } from 'react-router-dom'

const UserLayout = () => {
  return (
    <div>
        <UserNavbar/>
      <div className="admin-content">
        <Outlet />
      </div>
    </div>
  )
}

export default UserLayout

