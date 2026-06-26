import { STATUS } from "../interfaces/task.interface";

export class CreateTaskDto {
    title! : string; 
    description! : string;  
    status!:  STATUS
}


