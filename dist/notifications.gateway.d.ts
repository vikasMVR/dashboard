import { Server } from 'socket.io';
export declare class NotificationsGateway {
    server: Server;
    emitTaskEvent(event: string, payload: any): void;
}
