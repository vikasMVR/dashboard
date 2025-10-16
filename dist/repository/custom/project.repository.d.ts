import { DataSource, Repository } from 'typeorm';
import { Project } from '../../projects/project.entity';
export declare class ProjectRepository extends Repository<Project> {
    private dataSource;
    constructor(dataSource: DataSource);
    findActiveProjects(): Promise<Project[]>;
}
