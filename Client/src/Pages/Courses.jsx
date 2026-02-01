import CourseCard from '@/components/CourseCard'
import { setCourse } from '@/redux/courseSlice'
import axios from 'axios'
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'

export const coursesJson=[
       
  {
    "id": "c1",
    "title": "Full Stack Web Development (MERN)",
    "description": "Learn to build full-stack web applications using MongoDB, Express, React, and Node.js with real-world projects.",
    "image": "https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
  },
  {
    "id": "c2",
    "title": "React.js for Beginners",
    "description": "Master React fundamentals including components, hooks, state management, and modern best practices.",
    "image": "https://images.unsplash.com/photo-1633356122544-f134324a6cee"
  },
  {
    "id": "c3",
    "title": "Node.js & Express Backend",
    "description": "Build scalable REST APIs using Node.js, Express, JWT authentication, and MongoDB integration.",
    "image": "https://images.unsplash.com/photo-1627398242454-45a1465c2479"
  },
  {
    "id": "c4",
    "title": "JavaScript Mastery",
    "description": "Deep dive into JavaScript concepts like closures, promises, async/await, and ES6+ features.",
    "image": "https://images.unsplash.com/photo-1587620962725-abab7fe55159"
  },
  {
    "id": "c5",
    "title": "UI/UX Design with Tailwind CSS",
    "description": "Design beautiful, responsive user interfaces using Tailwind CSS and modern design principles.",
    "image": "https://images.unsplash.com/photo-1559028012-481c04fa702d"
  },
  {
    "id": "c6",
    "title": "Database Design with MongoDB",
    "description": "Learn NoSQL database concepts, schema design, aggregation pipeline, and performance optimization.",
    "image": "https://images.unsplash.com/photo-1544383835-bda2bc66a55d"
  },
  {
    "id": "c7",
    "title": "Authentication & Security",
    "description": "Implement secure authentication using JWT, OAuth, password hashing, and role-based access control.",
    "image": "https://images.unsplash.com/photo-1563013544-824ae1b704d3"
  },
  {
    "id": "c8",
    "title": "DevOps for Developers",
    "description": "Learn deployment, Docker basics, CI/CD pipelines, and hosting MERN applications in production.",
    "image": "https://images.unsplash.com/photo-1605902711622-cfb43c44367f"
  }
]

const Courses = () => {
  const dispatch=useDispatch()
  const {course}=useSelector(store=>store.course)

  useEffect(()=>{
    const getAllPublishedCourse=async()=>{
      try {
        const res=await axios.get(`http://localhost:8000/api/v1/course/published-courses`,{
          withCredentials:true
        })
        if(res.data.success){
          dispatch(setCourse(res.data.courses))
        }
      } catch (error) {
        console.log(error);
        
      }
    }
    getAllPublishedCourse()
  })

  return (
    <div className='bg-gray-100 pt-14'>
      <div className='min-h-screen max-w-7xl mx-auto py-10'>
        <div className='px-4'>
            <h1 className='text-4xl font-bold text-center text-gray-800 mb-4'>Our Courses</h1>
            <p className='text-center text-gray-600 mb-12'>Explore our created courses to boost your skills and career. Whether you're a begineer or an expert,we have something for everyone</p>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
                {
                    course?.map((course,idx)=>{
                        return <CourseCard key={idx} course={course}/>
                    })
                }
            </div>
        </div>
      </div>
    </div>
  )
}

export default Courses
