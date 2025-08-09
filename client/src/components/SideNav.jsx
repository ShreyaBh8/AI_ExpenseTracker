import { NavLink } from "react-router-dom"
import { MdSpaceDashboard } from "react-icons/md";
import { HiMiniArrowTrendingUp,HiMiniArrowTrendingDown } from "react-icons/hi2";
import { IoSettingsSharp } from "react-icons/io5";
import { RiLogoutCircleLine } from "react-icons/ri";
import { useUser } from "@clerk/clerk-react";
import {  useClerk } from "@clerk/clerk-react";

export const SideNav=()=>{
    const { user } = useUser();
    const { signOut } = useClerk();
    return(
        <div className="sidenav">
            <div className="sidenavImage">
                 <img src={user.imageUrl} alt="Profile" // style={{ width: '100px', borderRadius: '50%' }}
                />
                <p>{user.primaryEmailAddress.emailAddress}</p>
            </div>
            <div className="sideNavlinks">
                <NavLink to='/dashboard/main' className='menu-item'><MdSpaceDashboard />Dashboard</NavLink>
                <NavLink to='/dashboard/income' className='menu-item'><HiMiniArrowTrendingUp />Income</NavLink>
                <NavLink to='/dashboard/expense' className='menu-item'><HiMiniArrowTrendingDown />Expenses</NavLink>
                <NavLink to='/dashboard/settings' className='menu-item'><IoSettingsSharp />Settings</NavLink>
                <div onClick={() => signOut()} className='menu-item' style={{cursor:'pointer'}}><RiLogoutCircleLine />Logout</div> 
            </div>
        </div>
    )
}