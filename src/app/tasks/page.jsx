import { AddTasks } from '@/components/AddTasks';
import TasksCard from '@/components/TasksCard';
import { createATask } from '@/lib/action';
import { getTasks } from '@/lib/tasks';
import { Button } from '@heroui/react';
import Link from 'next/link';
import React from 'react';

const TasksPage = async () => {
    const tasks = await getTasks();
    return (
        <div>
            <h2>Tasks: {tasks.length}</h2>
            <AddTasks createATask={createATask}></AddTasks>
            <Link href="/tasks/new"><Button variant="secondary">Add New Task</Button></Link>
            <div className='grid grid-cols-3 gap-4 pt-8'>
                {
                    tasks.map(task => <TasksCard key={task.id} task={task}></TasksCard>)
                }
            </div>
        </div>
    );
};

export default TasksPage;