import Navbar from "../Layout/User/Navbar";
import profile from "../assets/Images/profile/profile-1.jpg"

export default function ProfilePage(){
    return(
        <>
        <Navbar />
              <div className="w-[90%] pt-24 mx-auto h-fit pb-6">
                    <div className="w-full h-64 -z-10 absolute -rotate-12 rounded-bl-full top-24 left-0 bg-[red]">
                        <div className="w-full h-48 -mt-1 -mr-1 -z-20 rounded-bl-full border border-[white]  bg-[#ffffff]">
                    </div>
                        <div className="     w-1/3 justify-self-end h-10 rounded-bl-full mt-2 bg-[black]"></div>
                    </div>
                <div className="w-full h-fit justify-items-center">
                    <div className="w-24 h-24 rounded-full bg-[white]">
                        <img className="h-full w-full object-cover object-center rounded-full" src={profile}></img>
                    </div>
                    <h3 className="text-xl font-semibold mt-3">Yahya TP</h3>
                </div>

        </div> 
        </>
    )
}