import { Project } from '../projects/project.entity';
import { User } from '../users/user.entity';
export declare class Task {
    id: number;
    title: string;
    description: string;
    status: string;
    project: Project;
    assignedTo: User | null;
    createdAt: Date;
    updatedAt: Date;
}
