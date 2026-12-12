import {Body, Controller, Cookies, Get, Header, HttpCode, HttpStatus, Post, Res} from '@nestjs/common';
import type { Response } from 'express';
import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @Header('Cache-Control', 'no-store')
  async login(
      @Body() dto: LoginDto,
      @Res({ passthrough: true }) response: Response,
  ) {
    const { user, sessionToken, expiresAt } = await this.authService.login(
        dto.email,
        dto.password,
    );

    response.cookie('taskroom_session', sessionToken, {
      httpOnly: true,
      secure: true,
      sameSite: 'lax',
      path: '/',
      expires: expiresAt,
    });

    return user;
  }

  @Get('me')
  @Header('Cache-Control', 'no-store')
  me(@Cookies('taskroom_session') sessionToken?: string) {
    return this.authService.getCurrentUser(sessionToken);
  }
}