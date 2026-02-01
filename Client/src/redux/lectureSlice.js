import { createSlice } from "@reduxjs/toolkit"

const lectureSlice=createSlice({
    name:"lecture",
    initialState:{
        // lecture:null
        lecture: []
    },
    reducers:{
        // actions
        setLecture:(state,action)=>{
            state.lecture=action.payload
            // state.lecture.push(action.payload)
        }
    }
})

export const {setLecture}=lectureSlice.actions
export default lectureSlice.reducer


