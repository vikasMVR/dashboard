import { Repository } from 'typeorm';
import { Project } from './project.entity';
export declare class ProjectsService {
    private readonly projectRepo;
    constructor(projectRepo: Repository<Project>);
    findAllActive(): Promise<Project[]>;
    findOne(id: number): Promise<Project>;
    create(projectData: Partial<Project>): Promise<Project>;
    update(id: number, projectData: Partial<Project>): Promise<Project>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
