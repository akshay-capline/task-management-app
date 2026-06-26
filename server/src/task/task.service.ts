import { Injectable } from '@nestjs/common';
import { Task } from './interfaces/task.interface';

@Injectable()
export class TaskService {

    private task : Task[] = [];

    create(t : Task) {
        this.task.push(t);
    }

    delete(id : number) { 
        const updatedTask = this.task.filter((t) => t.id !== id);
        this.task = updatedTask;
        return this.task;
    }

    getAll(){
        return this.task;
    }

    get(id : number) {
        return this.task.find((t) => t.id === id);
    }

}
