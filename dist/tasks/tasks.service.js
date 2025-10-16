"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TasksService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const task_entity_1 = require("./task.entity");
const project_entity_1 = require("../projects/project.entity");
const user_entity_1 = require("../users/user.entity");
const notifications_gateway_1 = require("../notifications.gateway");
let TasksService = class TasksService {
    tasksRepo;
    projectsRepo;
    usersRepo;
    notificationsGateway;
    constructor(tasksRepo, projectsRepo, usersRepo, notificationsGateway) {
        this.tasksRepo = tasksRepo;
        this.projectsRepo = projectsRepo;
        this.usersRepo = usersRepo;
        this.notificationsGateway = notificationsGateway;
    }
    async create(data) {
        const project = await this.projectsRepo.findOne({ where: { id: data.projectId } });
        if (!project)
            throw new common_1.NotFoundException('Project not found');
        let assignedUser = null;
        if (data.assignedToId !== undefined && data.assignedToId !== null) {
            assignedUser = await this.usersRepo.findOne({ where: { id: data.assignedToId } });
            if (!assignedUser)
                throw new common_1.NotFoundException('User not found');
        }
        const task = this.tasksRepo.create({
            title: data.title,
            description: data.description,
            status: data.status || 'TODO',
            project,
            assignedTo: assignedUser,
        });
        const saved = await this.tasksRepo.save(task);
        this.notificationsGateway.emitTaskEvent('task.created', saved);
        return saved;
    }
    findAll() {
        return this.tasksRepo.find({ relations: ['project', 'assignedTo'] });
    }
    async findOne(id) {
        const task = await this.tasksRepo.findOne({ where: { id }, relations: ['project', 'assignedTo'] });
        if (!task)
            throw new common_1.NotFoundException('Task not found');
        return task;
    }
    async update(id, data) {
        const task = await this.findOne(id);
        if (data.title)
            task.title = data.title;
        if (data.description)
            task.description = data.description;
        if (data.status)
            task.status = data.status;
        if (data.assignedToId !== undefined) {
            if (data.assignedToId === null)
                task.assignedTo = null;
            else {
                const user = await this.usersRepo.findOne({ where: { id: data.assignedToId } });
                if (!user)
                    throw new common_1.NotFoundException('User not found');
                task.assignedTo = user;
            }
        }
        const updated = await this.tasksRepo.save(task);
        this.notificationsGateway.emitTaskEvent('task.updated', updated);
        return updated;
    }
    async remove(id) {
        const task = await this.findOne(id);
        await this.tasksRepo.remove(task);
        this.notificationsGateway.emitTaskEvent('task.deleted', { id });
        return { removed: true };
    }
};
exports.TasksService = TasksService;
exports.TasksService = TasksService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(task_entity_1.Task)),
    __param(1, (0, typeorm_1.InjectRepository)(project_entity_1.Project)),
    __param(2, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository,
        notifications_gateway_1.NotificationsGateway])
], TasksService);
//# sourceMappingURL=tasks.service.js.map