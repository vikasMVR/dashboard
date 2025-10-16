import { OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Repository } from 'typeorm';
import { User } from './users/user.entity';
import { Task } from './tasks/task.entity';
export declare class NotificationsGateway implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect {
    private readonly usersRepo;
    private readonly tasksRepo;
    server: Server;
    private logger;
    constructor(usersRepo: Repository<User>, tasksRepo: Repository<Task>);
    afterInit(server: Server): void;
    handleConnection(client: Socket): void;
    handleDisconnect(client: Socket): void;
    sendNotification(message: string): void;
    sendTaskNotification(taskId: number): Promise<void>;
    sendUserNotification(userId: number, message: string): Promise<void>;
}
