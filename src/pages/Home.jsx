import React, { useEffect, useState } from 'react'
import HeroSection from '../components/HeroSection'
import Card from '../components/card'

const Home = () => {
  const [courses, setcourses] = useState([])
  useEffect(()=>{
    async function getcourses(){
      const res =  await fetch("https://courses-api-swart.vercel.app/api/courses")
      const data = await res.json()
      setcourses(data)
    }
    getcourses()
  },[])
  return (
      <div>
        <HeroSection/>

        <div className='flex flex-wrap mt-5 mb-5 '>
          {courses.map((courses)=>(
            <Card Card={courses}/>
          ))}
        </div>

      </div>

  )
}

export default Home