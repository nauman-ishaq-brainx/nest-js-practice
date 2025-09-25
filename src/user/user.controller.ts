import { Controller, Get, Patch, Req, UseGuards } from '@nestjs/common';
import type { User } from 'generated/prisma';
import { GetUser } from 'src/auth/decorator';
import { jwtGuard } from 'src/auth/guard';


@UseGuards(jwtGuard)
@Controller('users')
export class UserController {


    
    @Get('me')
    getMe(@GetUser() user: User) {
        return user;
    }


    @Patch()
    ediUser() {}
}
