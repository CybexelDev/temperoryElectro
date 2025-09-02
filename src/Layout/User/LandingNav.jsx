import logo from '../../assets/Images/wholeIcons/logo2.png'
import landing from '../../assets/Images/LandingPage/landing-right.png'


export default function LandingNav() {
    return (
        <>
            <div className="w-[90%] mx-auto mt-4 h-14 justify-between flex">
                <div className='w-2/3 -z-10 h-[25vh] right-0 top-0 absolute'>
                    <div className='w-full h-full  bg-[black] rounded-bl-[500px]'>
                    </div>
                    <div className='w-6 h-6 bg-[#424141] rounded-full -mt-20'></div>
                    <div className='w-10 h-10 bg-[#999797] rounded-full mt-2 ml-2'></div>

                </div>
                <img className='h-full' src={logo}>
                </img>
               
            </div>
        </>
    )
}