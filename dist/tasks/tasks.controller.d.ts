import { TasksService } from './tasks.service';
export declare class TasksController {
    private svc;
    constructor(svc: TasksService);
    create(body: any): Promise<import("./task.entity").Task>;
    findAll(): Promise<import("./task.entity").Task[]>;
    findOne(id: number): Promise<import("./task.entity").Task>;
    update(id: number, body: any): Promise<import("./task.entity").Task>;
    remove(id: number): Promise<{
        removed: boolean;
    }>;
}
