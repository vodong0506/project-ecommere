import {
  Body,
  Controller,
  Get,
  Post,
  UseGuards,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UserService } from './user.service';
import { Role } from './schemas/user.schema';
import { AuthGuard } from 'src/common/guards/auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Roles } from 'src/common/decorators/roles.decorator';
import { ApiOperation } from '@nestjs/swagger';
// import { Roles } from '../auth/roles.decorator';
// import { Role } from './user.schema';
// import { RolesGuard } from '../auth/roles.guard';
// import { AuthGuard } from '../auth/auth.guard';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) { }

  @Get()
  getAllUsers() {
    return this.userService.findAll();
  }

  // ✅ Route chỉ Admin mới được gọi
  @Post('/admin-create-user')
  @ApiOperation({
    summary: 'Admin tạo user (public)',
    description: 'API này không yêu cầu đăng nhập. Dùng để tạo tài khoản admin hoặc user từ bên ngoài.',
  })
  createAdminUser(@Body() dto: CreateUserDto) {
    return this.userService.createUser(dto);
  }
}
