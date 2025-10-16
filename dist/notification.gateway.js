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
exports.NotificationsGateway = void 0;
const websockets_1 = require("@nestjs/websockets");
const socket_io_1 = require("socket.io");
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const user_entity_1 = require("./users/user.entity");
const task_entity_1 = require("./tasks/task.entity");
let NotificationsGateway = class NotificationsGateway {
    usersRepo;
    tasksRepo;
    server;
    logger = new common_1.Logger('NotificationsGateway');
    constructor(usersRepo, tasksRepo) {
        this.usersRepo = usersRepo;
        this.tasksRepo = tasksRepo;
    }
    afterInit(server) {
        this.logger.log('WebSocket initialized');
    }
    handleConnection(client) {
        this.logger.log(`Client connected: ${client.id}`);
    }
    handleDisconnect(client) {
        this.logger.log(`Client disconnected: ${client.id}`);
    }
    sendNotification(message) {
        this.server.emit('notification', message);
    }
    async sendTaskNotification(taskId) {
        const task = await this.tasksRepo.findOne({
            where: { id: taskId },
            relations: ['assignedTo'],
        });
        if (!task)
            return;
        const message = `Task "${task.title}" assigned to ${task.assignedTo?.username ?? 'No one'}`;
        this.sendNotification(message);
    }
    async sendUserNotification(userId, message) {
        const user = await this.usersRepo.findOne({ where: { id: userId } });
        if (!user)
            return;
        this.sendNotification(`User ${user.username}: ${message}`);
    }
};
exports.NotificationsGateway = NotificationsGateway;
__decorate([
    (0, websockets_1.WebSocketServer)(),
    __metadata("design:type", socket_io_1.Server)
], NotificationsGateway.prototype, "server", void 0);
exports.NotificationsGateway = NotificationsGateway = __decorate([
    (0, common_1.Injectable)(),
    (0, websockets_1.WebSocketGateway)({ cors: true }),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __param(1, (0, typeorm_1.InjectRepository)(task_entity_1.Task)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], NotificationsGateway);
//# sourceMappingURL=notification.gateway.js.map