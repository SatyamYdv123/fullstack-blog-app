import { Outlet } from 'react-router-dom'
import logo from "../assets/logo.svg"
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Navbar() {

  const { token,name } = useSelector((state) => state.user);

  return (
    <>
      <div className='bg-white max-w-full flex justify-between items-center border-b border-slate-200 shadow-sm h-[70px] px-6 md:px-10 sticky top-0 z-50'>
        <div className='flex gap-6 items-center'>
          <Link to={"/"}>
            <div className='flex items-center hover:opacity-80 transition duration-200'>
              <img src={logo} alt="" className='h-9 w-auto' />
            </div>
          </Link>

          <div className='relative'>
            <i className='fi fi-rr-search absolute text-lg top-1/2 -translate-y-1/2 left-4 text-slate-400'></i>
            <input
              type="text"
              placeholder='Search'
              className='focus:outline-none rounded-full pl-11 pr-5 py-2.5 w-40 md:w-64 bg-slate-100 border border-transparent focus:border-indigo-300 focus:bg-white focus:ring-2 focus:ring-indigo-100 transition duration-200 text-sm text-slate-700 placeholder:text-slate-400'
            />
          </div>
        </div>

        <div className='flex items-center gap-7'>
          <Link to={"/add-blog"}>
            <div className='flex items-center gap-2 text-slate-600 hover:text-indigo-600 transition duration-200 cursor-pointer'>
              <i className='fi fi-ts-drawer-alt text-lg'></i>
              <span className='font-medium text-sm'>write</span>
            </div>
          </Link>

          {
            token ? <div className='px-4 py-2 rounded-full bg-indigo-50 text-indigo-700 font-semibold text-sm border border-indigo-100'>{name}</div> :
              <div className='flex items-center gap-3'>
                <Link to={"/signup"}>
                  <button className='px-5 py-2 rounded-full bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 shadow-sm hover:shadow-md transition duration-200'>Signup</button>
                </Link>

                <Link to={"/signin"}>
                  <button className='px-5 py-2 rounded-full border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-100 transition duration-200'>Signin</button>
                </Link>
              </div>
          }
        </div>
      </div>

      <Outlet />
    </>
  )
}

export default Navbar;