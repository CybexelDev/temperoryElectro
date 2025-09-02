

import { useEffect, useState } from 'react';
import landing from '../../assets/Images/LandingPage/landing3.png'

export default function LandingPage() {
  const [wordIndex, setWordIndex] = useState(0)
  const [changingWord,setChangingWord] = useState('New')


  
  useEffect(()=>{

    console.log(wordIndex,changingWord,'haaa');
    const arr = ['New','Unveiled ','Latest ','Featured ','Trending']

    setTimeout(() => {
      let i = wordIndex
        if(i==4){
          i = 0
          setWordIndex(i)
        }
        else{
          i ++
          setWordIndex(i)
        }
        
        setChangingWord(arr[i])
    }, 3000);
  
  },[wordIndex,changingWord])

  return (
    <>
      <div className="h-[25vh] justify-end flex w-[90%] mx-auto">

        <div className='w-full h-full justify-end flex flex-col '>
          <h3 className='text-[#3d3d3f] text-xl'>Let's Start</h3>
          <h3 className='text-[black] text-2xl font-semibold'>{changingWord}</h3>
        </div>

        <img className='h-full transform scale-x-[-1]'
          style={{ filter: "drop-shadow(-20px 10px 8px rgba(0, 0, 0, 0.2)) " }}
          src={landing} ></img>

      </div>
    </>
  )
}