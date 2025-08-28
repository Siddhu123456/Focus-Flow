import {createSlice} from '@reduxjs/toolkit'

const tasksSlice = createSlice({
    name : 'tasks',
    initialState : {
            taskCount : 0,
            completedTasks : 0,
            tasks : []
        },
    reducers : {
        addTask : (state,action) => {
            state.tasks.push(action.payload);
            state.taskCount += 1;
        },
        deleteTask : (state,action) => {
            const titleToDelete = action.payload;
            state.tasks = state.tasks.filter((task) => task.title !== titleToDelete);
            state.completedTasks += 1;
        }
    }
});

export const {addTask,deleteTask} = tasksSlice.actions;

export const taskReducer = tasksSlice.reducer;