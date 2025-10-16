import { Repository } from 'typeorm';
import { User } from './user.entity';
export declare class UsersService {
    private readonly repo;
    constructor(repo: Repository<User>);
    create(username: string, password: string, role?: string): Promise<User>;
    findAll(): Promise<User[]>;
    findOne(id: number): Promise<User>;
    findOneByUsername(username: string): Promise<User | null>;
    update(id: number, data: Partial<User>): Promise<User>;
    remove(id: number): Promise<void>;
}
