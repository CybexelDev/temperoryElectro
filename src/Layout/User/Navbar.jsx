import logo from '../../assets/Images/wholeIcons/logo2.png'
import NavDropdown from '../../Components/DropDowns/NavDropdown'


export default function Navbar() {
    return (
        <>
            <div className="w-full px-4 fixed top-0 bg-[#ffffff] justify-self-center mx-auto pt-4 pb-4 h-fit justify-between flex">
            
                <img className='h-12' src={logo}>
                </img>
                <NavDropdown />
            </div>
        </>
    )
}