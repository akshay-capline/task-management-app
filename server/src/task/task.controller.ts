import { Controller, Get, Post } from '@nestjs/common';
import { TaskService } from './task.service';
import type { Task } from './interfaces/task.interface';
import { CreateTaskDto } from './dto/create-task.dto';


@Controller('task')
export class TaskController {

    constructor(private readonly taskService : TaskService){}

    @Get()
    getAllTask() : Task[] {
        return this.taskService.getAll();
    }


    @Post()
    create(task : CreateTaskDto) : Task{
        const newTask  : Task = {
            ...task, created_at : Date.now(), id : this.taskService.getAll().length 
        } 

        this.taskService.create(newTask);

        return newTask;
    }


}
