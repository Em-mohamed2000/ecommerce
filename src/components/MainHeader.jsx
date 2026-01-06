
import { IoPersonCircleOutline } from "react-icons/io5";
import { FaShoppingCart } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
import { FaAngleDown } from "react-icons/fa6";
export default function MainHeader() {

  
  return (
    <div>
            <header>
        <div className="w-full h-[38px] bg-black text-white flex flex-row  items-center justify-center gap-30">
          <div className="flex  flex-row items-center justify-center gap-3 text-[10px] lg:text-[14px] p-3">
            <p>
            
            Sign up and get 20% off to your first order. Sign Up Now
            </p>
            <a href="#" className="underline cursor-pointer ">
             
              ShopNow
            </a>
          </div>
        </div>

        <div className="navbar bg-white shadow-sm  w-full h-[65px]  flex items-center flex-row lg:justify-center lg:gap-[12px]">
          <div className="w-[1240px] h-[48px] flex flex-row justify-between items-center">

          <div className="navbar-start w-[160px]">
            <div className="dropdown">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost lg:hidden"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor" >
                    <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />
                </svg>
              </div>
              <ul
                tabIndex="-1"
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow 
                cursor-pointer font-bold  capitalize text-[16px]">
           
                <li>
                  <a>Shop<FaAngleDown /></a>
                </li>
                <li>
                  <a>On Sale</a>
                </li>
                <li>
                
                  <a>New Arrivals</a>
                </li>
                <li>
                 
                  <a>Brands</a>
                </li>
              </ul>
            </div>
            <a className="btn btn-ghost text-3xl font-black ">SHOP.CO</a>
          </div>
          <div className="navbar-center hidden  font-normal text-[16px]  capitalize lg:flex cursor-pointer">
            <ul className="menu menu-horizontal px-1">
              
             <li>
                  <a className="font-bold">Shop <FaAngleDown  className="text-[12px]"/></a>
                </li>
                <li>
                  <a>On Sale</a>
                </li>
                <li>
                
                  <a>New Arrivals</a>
                </li>
                <li>
                 
                  <a>Brands</a>
                </li>

                
            </ul>
          </div>
          <div className="navbar-end flex flex-row items-center gap-5 justify-end">
            <label className="input rounded-[62px] hidden lg:flex w-[577px] h-[40px] bg-[#F0F0F0] border-0 focus:border-0">
              <svg
                className="h-[1em] opacity-50"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                  fill="none"
                  stroke="currentColor"
                >
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.3-4.3"></path>
                </g>
              </svg>
              <input type="search" className=" text-gray-500 rounded focus:placeholder:text-transparent " placeholder="Search for products..." />
            </label>

            <div className=" flex flex-row items-center gap-4">
              <FaSearch className= "lg:hidden cursor-pointer "/>
             <FaShoppingCart  className="text-[23px] cursor-pointer" />
             <IoPersonCircleOutline  className="text-[23px] cursor-pointer" />
            </div>
          </div>
        </div>
      </div>
      </header>
    </div>
  )
}
