import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from '../user/service/user.service';
import { compare } from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { AuthJwtPayload } from './types/auth-jwtPayload';
import { CurrentUser } from './types/currentUser';

@Injectable()
export class AuthService {
    constructor(private userService: UserService, private jwtService:JwtService) {}

    async validateUser(username: string, pass: string): Promise<any> {
        const user = await this.userService.findByUsername(username)

        if (!user) throw new UnauthorizedException('User not found')

        const isPasswordMatch = await compare(pass, user.password)

        if (!isPasswordMatch) throw new UnauthorizedException('Invalid credentials')

        return { id: user.id, username: user.username }
    }

    login(userId: number){
        const payload: AuthJwtPayload = { sub: userId };
        return this.jwtService.sign(payload)
    }

    async validateJwtUser(userId: number) {
        const user = await this.userService.findById(userId);
        if (!user) throw new UnauthorizedException('User not found');
        const currentUser: CurrentUser = { id: user.id, role: user.role };
        return currentUser;
    }
}