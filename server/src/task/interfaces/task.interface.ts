export type STATUS = 'TODO' | 'IN_PROGRESS' | 'DONE'; 

export interface Task {
    id : number,
    title : string, 
    description : string, 
    created_at : number, 
    updated_at? : string, 
    status : STATUS
}

