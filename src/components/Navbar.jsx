import React from 'react'
import { BsSunFill } from "react-icons/bs";
import { FaUserAlt } from "react-icons/fa";
import { IoSettingsSharp } from "react-icons/io5";
const Navbar = () => {
  return (
    <>
    <div className="nav flex items-center justify-between px-[100px] h-[90px] border-b-[1px] border-gray-900">
      <div className="logo">
            <h3 className="text-[25px] font-[700] logo_text">Craftix</h3>
      </div>
      <div className="icons flex items-center gap-[15px]">
        <div className="icon"><BsSunFill /></div>
        <div className="icon"><FaUserAlt /></div>
        <div className="icon"><IoSettingsSharp /></div>

      </div>
     </div>

    </>
  )
}

export default Navbar