import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import { useNavigate } from 'react-router-dom'
// import { ChevronDownIcon } from '@heroicons/react/20/solid'

export default function NavDropdown() {

  const navigate = useNavigate()

  return (
    <>
      <Menu as="div" className="relative z-50 inline-block">
        <MenuButton className="inline-flex w-full justify-center gap-x-1.5 rounded-md  px-3 py-2 text-sm font-semibold text-gray-900 shadow-xs inset-ring-1 inset-ring-gray-300 hover:bg-gray-50">
          <div className='content-center h-7 w-7'>
            <svg xmlns="http://www.w3.org/2000/svg" className='h-full' viewBox="0 0 16 16"><path fill="black" d="M1 2.75A.75.75 0 0 1 1.75 2h12.5a.75.75 0 0 1 0 1.5H1.75A.75.75 0 0 1 1 2.75m0 5A.75.75 0 0 1 1.75 7h12.5a.75.75 0 0 1 0 1.5H1.75A.75.75 0 0 1 1 7.75M1.75 12h12.5a.75.75 0 0 1 0 1.5H1.75a.75.75 0 0 1 0-1.5" /></svg>
          </div>
          {/* <ChevronDownIcon aria-hidden="true" className="-mr-1 size-5 text-gray-400" /> */}
        </MenuButton>

        <MenuItems
          transition
          className="absolute right-0 z-50 mt-2 w-fit origin-top-right rounded-md bg-white border border-[#b4b4b465] shadow-lg outline-1 outline-black/5 transition data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"
        >
          <div className="py-1">
            <MenuItem>

              <button
                onClick={()=>{
                    navigate('/profile')
                }}
                className="flex gap-2 px-4 py-2 text-sm text-gray-700 items-center data-focus:bg-gray-100 data-focus:text-gray-900 data-focus:outline-hidden"
              >

                <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24"><path fill="currentColor" fillRule="evenodd" d="M12 4a8 8 0 0 0-6.96 11.947A4.99 4.99 0 0 1 9 14h6a4.99 4.99 0 0 1 3.96 1.947A8 8 0 0 0 12 4m7.943 14.076q.188-.245.36-.502A9.96 9.96 0 0 0 22 12c0-5.523-4.477-10-10-10S2 6.477 2 12a9.96 9.96 0 0 0 2.057 6.076l-.005.018l.355.413A9.98 9.98 0 0 0 12 22q.324 0 .644-.02a9.95 9.95 0 0 0 5.031-1.745a10 10 0 0 0 1.918-1.728l.355-.413zM12 6a3 3 0 1 0 0 6a3 3 0 0 0 0-6" clipRule="evenodd"></path></svg>              <h5 className=''> Profile</h5>
              </button>
            </MenuItem>
            <MenuItem>

              <button
                onClick={()=>{
                  navigate('/cart')
                }}
                className="flex gap-2 px-4 py-2 text-sm text-gray-700 items-center data-focus:bg-gray-100 data-focus:text-gray-900 data-focus:outline-hidden"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24"><path fill="currentColor" d="M2.787 2.28a.75.75 0 0 1 .932.507l.55 1.863h14.655c1.84 0 3.245 1.717 2.715 3.51l-1.655 5.6c-.352 1.193-1.471 1.99-2.715 1.99H8.113c-1.244 0-2.362-.797-2.715-1.99L2.281 3.212a.75.75 0 0 1 .506-.931M6.25 19.5a2.25 2.25 0 1 1 4.5 0a2.25 2.25 0 0 1-4.5 0m8 0a2.25 2.25 0 1 1 4.5 0a2.25 2.25 0 0 1-4.5 0"></path></svg>              <h5 className=''> Cart</h5>
              </button>
            </MenuItem>
            <MenuItem>

              <a
                href="#"
                className="flex gap-2 px-4 py-2 text-sm text-gray-700 items-center data-focus:bg-gray-100 data-focus:text-gray-900 data-focus:outline-hidden"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24"><path fill="currentColor" d="M9.113 8.8c.34-.297.744-.526 1.19-.661l.247-.065l.16-.03l.176-.025l.18-.015l.184-.005h7.5a3.25 3.25 0 0 1 3.245 3.065l.005.185v7.5a3.25 3.25 0 0 1-3.066 3.245l-.184.005h-7.5a3.25 3.25 0 0 1-3.245-3.066L8 18.75v-7.5l.017-.339l.062-.377l.059-.223l.08-.236l.087-.202l.082-.162l.094-.163l.146-.217l.094-.123l.135-.156l.108-.112zm6.469-4.567l.052.177l.694 2.588H11.25A4.25 4.25 0 0 0 7 11.249v6.434a3.25 3.25 0 0 1-2.895-2.228l-.052-.176l-1.941-7.245a3.25 3.25 0 0 1 2.12-3.928l.178-.052l7.244-1.941a3.25 3.25 0 0 1 3.928 2.12"></path></svg>              <h5 className=''>Collections</h5>
              </a>
            </MenuItem>
            <form action="#" method="POST">
              <MenuItem>

                <a
                  href="#"
                  className="flex text-[#c52929] gap-2 px-4 py-2 text-sm items-center data-focus:bg-gray-100 data-focus:text-gray-900 data-focus:outline-hidden"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24"><path fill="#da0101" d="M12 3.25a.75.75 0 0 1 0 1.5a7.25 7.25 0 0 0 0 14.5a.75.75 0 0 1 0 1.5a8.75 8.75 0 1 1 0-17.5"></path><path fill="#da0101" d="M16.47 9.53a.75.75 0 0 1 1.06-1.06l3 3a.75.75 0 0 1 0 1.06l-3 3a.75.75 0 1 1-1.06-1.06l1.72-1.72H10a.75.75 0 0 1 0-1.5h8.19z"></path></svg>              <h5 className=''>Logout</h5>
                </a>
              </MenuItem>
            </form>
          </div>
        </MenuItems>
      </Menu>
    </>



  )
}
