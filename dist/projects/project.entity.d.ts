import { Task } from '../tasks/task.entity';
export declare class Project {
    id: number;
    name: string;
    description: string;
    isActive: boolean;
    tasks: Task[];
}
