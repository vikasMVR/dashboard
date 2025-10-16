import { Repository } from 'typeorm';
import { Task } from './task.entity';
import { Project } from '../projects/project.entity';
import { User } from '../users/user.entity';
import { NotificationsGateway } from '../notifications.gateway';
export declare class TasksService {
    private tasksRepo;
    private projectsRepo;
    private usersRepo;
    private notificationsGateway;
    constructor(tasksRepo: Repository<Task>, projectsRepo: Repository<Project>, usersRepo: Repository<User>, notificationsGateway: NotificationsGateway);
    create(data: any): Promise<Task>;
    findAll(): Promise<Task[]>;
    findOne(id: number): Promise<Task>;
    update(id: number, data: any): Promise<Task>;
    remove(id: number): Promise<{
        removed: boolean;
    }>;
}
