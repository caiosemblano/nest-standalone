import { User } from "./user.entity";
import { Injectable } from "@nestjs/common";

@Injectable()
export class UserService {
    findAll(): User[] {
        return []
    }
}