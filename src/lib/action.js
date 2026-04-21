 'use server'
import { revalidatePath } from "next/cache";
import { postTask } from "./tasks";
import { redirect } from "next/navigation";

export const createATask = async(formData) => {
    'use server'
    // const name = formData.get('name');
    // const description = formData.get('description');
    // const priority = formData.get('priority');
    // const status = formData.get('status');
    // const assignedTo = formData.get('assignedTo');

    // const newTask = {
    //     name,
    //     description,
    //     priority,
    //     status,
    //     assignedTo
    // };

    const newTask = Object.fromEntries(formData.entries());

    console.log(newTask, 'Adding a task with name');

  const res =  await postTask(newTask);
  if(res.ok){
    revalidatePath('/tasks'); // revalidate the tasks page after adding a new task
  }

    return res;
}

export const newTaskAciton = async(formData) => {
   
    const newTask = Object.fromEntries(formData.entries());
    console.log(newTask, 'Adding a task with name');
    // if(!newTask.title){
    //     return {ok: false, message: 'Title is required'}
    // }
    // if(newTask.title.length < 6){
    //     return {ok: false, error: 'Title must be at least 6 characters'}
    // }
    const res =  await postTask(newTask);
    if(res.ok){
        revalidatePath('/tasks');
        redirect('/tasks');

    }
    return res;
}