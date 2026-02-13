import React, { useEffect } from 'react';
import { useSelector , useDispatch} from 'react-redux';
import { deleteTask, fetchTodo } from '../features/taskSlice';
import EditTask from './EditTask';

const TaskList = () => {
 
    // state.tasks.tasks,   store tasks then taskSlice tasks
    // state.tasks.loading,  store loading then taskSlice loading
    // state.tasks.error,  store error then taskSlice error
    const tasks= useSelector((state) => state.tasks.tasks)
    const loading= useSelector((state) => state.tasks.loading)
     const error= useSelector((state) => state.tasks.error)
    const dispatch= useDispatch();

      useEffect(() =>{
        dispatch(fetchTodo())

    },[dispatch]);

      const handleDelete = (id) =>{
        dispatch(deleteTask(id))
      }

     if(loading){
        return <p>Tasks are Loading...</p>
     }
     if(error){
        return <p>There is error {error}</p>
     }

   
      return (
    <div>
        <div>
            <h2 >Task</h2>
            <ul className='space-y-4'>
                {tasks.map((task) => (
                    <li key={task.id} className='bg-gray-50 p-4 rounded-md shadow-sm flex justify-between '>
                        <div>
                            <h3 className='text-l font-medium text-gray-800'>{task.title}</h3>
                            {task.description && <p className='italic inderline'>{task.description}</p>}

                            <p>Status: {task.status}</p>
                        </div>

                        <div className='flex space-x-2'> 
                           <EditTask task={task} />
                             <button className='px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600' onClick={()=>handleDelete(task.id)}>Delete</button>
                        </div>
                    </li>
                    

                ))}
            </ul>
        </div>
      
    </div>
  );
}

export default TaskList;
