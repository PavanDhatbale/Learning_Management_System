import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import React, { useState } from 'react'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from '@/components/ui/button'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Loader2 } from 'lucide-react'


const CreateCourse = () => {
  const [loading,setLoading]=useState(false)
  const [courseTitle,setCourseTitle]=useState("")
  const [category,setCategory]=useState("")
  const navigate=useNavigate()

  const getSelectedCategory=(value)=>{
    setCategory(value)
  }

  const createCourseHandler=async()=>{
    try {
      setLoading(true)
      const res=await axios.post('http://localhost:8000/api/v1/course/',{courseTitle,category},{
        headers:{
          "Content-Type":"application/json"
        },
        withCredentials:true
      })
      if(res.data.success){
        navigate('/admin/course')
        toast.success(res.data.message)
      }
    } catch (error) {
      console.log(error);
      
    }finally{
      setLoading(false)
    }
  }
  return (
    <div className='p-3 md:pr-20 h-screen'>
      <h1 className='text-2xl font-bold'>Lets Add <span className='text-blue-500'>CreateCourse</span></h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugit maxime sint dignissimos delectus accusamus repellat!</p>
      <div className='mt-10'>
        <div>
          <Label>Title</Label>
          <Input 
          value={courseTitle} 
          onChange={(e)=>setCourseTitle(e.target.value)} 
          type="text" 
          placeholder="Your Course Name" className='bg-white' />
        </div>
        <div className='mt-4 mb-5'>
          <Label>Category</Label>
          <Select onValueChange={getSelectedCategory}>
            <SelectTrigger className="w-full max-w-48 bg-white">
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Category</SelectLabel>
                <SelectItem value="Next JS">Next JS</SelectItem>
                <SelectItem value="Data Science">Data Science</SelectItem>
                <SelectItem value="Frontend Development">Frontend Development</SelectItem>
                <SelectItem value="Backend Development">Backend Development</SelectItem>
                <SelectItem value="MernStack Development">MernStack Development</SelectItem>
                <SelectItem value="Javascript">Javascript</SelectItem>
                <SelectItem value="Python">Python</SelectItem>
                <SelectItem value="Docker">Docker</SelectItem>
                <SelectItem value="MongoDB">MongoDB</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>

        </div>
        <div className='flex gap-2 '>
          <Button onClick={()=>navigate('/admin/course')} variant='outline'>Cancel</Button>
          <Button disabled={loading} onClick={createCourseHandler} className='bg-blue-500 hover:bg-blue-600'>
            {
              loading ? <><Loader2 className='animate-spin mr-1 h-4 w-4 '/> Please Wait</> : "Create"
            }
          </Button>
        </div>
      </div>

    </div>
  )
}

export default CreateCourse
