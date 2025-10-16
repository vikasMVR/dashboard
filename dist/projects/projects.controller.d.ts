import { ProjectsService } from './projects.service';
export declare class ProjectsController {
    private readonly projectsService;
    constructor(projectsService: ProjectsService);
    findAll(): Promise<import("./project.entity").Project[]>;
    findOne(id: number): Promise<import("./project.entity").Project>;
    create(projectData: any, req: any): Promise<import("./project.entity").Project>;
    update(id: number, projectData: any): Promise<import("./project.entity").Project>;
    remove(id: number): Promise<{
        message: string;
    }>;
}
