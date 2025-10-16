"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectRepository = void 0;
const typeorm_1 = require("typeorm");
const project_entity_1 = require("../../projects/project.entity");
class ProjectRepository extends typeorm_1.Repository {
    dataSource;
    constructor(dataSource) {
        super(project_entity_1.Project, dataSource.createEntityManager());
        this.dataSource = dataSource;
    }
    async findActiveProjects() {
        return this.find({ where: { isActive: true } });
    }
}
exports.ProjectRepository = ProjectRepository;
//# sourceMappingURL=project.repository.js.map