import { Task } from '../tasks/task.entity';
export declare class User {
    id: number;
    username: string;
    password: string;
    role: string;
    tasks: Task[];
}
