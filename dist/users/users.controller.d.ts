import { UsersService } from './users.service';
export declare class UsersController {
    private usersService;
    constructor(usersService: UsersService);
    create(userData: any): Promise<import("./user.entity").User>;
    findAll(): Promise<import("./user.entity").User[]>;
}
