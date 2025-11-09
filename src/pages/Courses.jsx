import React, { useEffect, useState } from 'react'
import {Card} from '../components/card'


const Courses = () => {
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
        <div className='flex flex-wrap mt-5 mb-5 '>
          {courses.map((courses)=>(
            <Card Card={courses}/>
          ))}
        </div>

      </div>

  )
}

export default Courses