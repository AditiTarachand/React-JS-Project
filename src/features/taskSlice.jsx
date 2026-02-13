import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import AddTask from "../components/AddTask";
import EditTask from "../components/EditTask";


   const initialState = {
    tasks:[],
    loading: false,
    error: null,
    status:'All'
}

export const fetchTodo = createAsyncThunk('tasks/fetchTodo', async () => {
  const  response= await fetch('https://jsonplaceholder.typicode.com/todos?_limit=10')

  const data = await response.json();
    return data.map(task =>({
      id:task.id,
      title: task.title,
      description:'',
      status: task.completed ? 'Completed' : 'Todo'
    }))
})

const taskSlice =  createSlice({
    name:'tasks',
    initialState,
    reducers:{
        addTask: (state, action) =>{state.tasks.push(action.payload)},

        editTask:(state, action) =>{
            
            state.tasks= state.tasks.map(task =>
            task.id === action.payload.id ? action.payload : task
            )
        },
        deleteTask:(state, action) =>{
            state.tasks= state.tasks.filter(task => task.id !== action.payload)
        }
    } ,



    //Extra reducers for handling async actions,from API calls, we can handle the different states of the async action (pending, fulfilled, rejected) and update the state accordingly.
    extraReducers:(builder)=>{
      builder.addCase(fetchTodo.pending, (state) =>{
        state.loading = true;
        state.error = null;

      }).addCase(fetchTodo.fulfilled, (state, action) =>{
        state.loading=false;
        state.tasks= action.payload;
      }).addCase(fetchTodo.rejected, (state, action) =>{
        state.loading= false;
        state.error= action.error.message;
      })

    }
})

export const { addTask, editTask ,deleteTask} = taskSlice.actions;
export default taskSlice.reducer;