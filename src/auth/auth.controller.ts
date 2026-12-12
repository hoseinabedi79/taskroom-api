import {Body, Controller, Cookies, Get, Header, HttpCode, HttpStatus, Post, Req, Res, UseGuards} from '@nestjs/common';
import type { Response } from 'express';
import { AuthService } from './auth.service.js';
import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';
import { SessionGuard, type AuthenticatedRequest } from './guards/session.guard.js';

const SESSION_COOKIE_NAME = 'taskroom_session';
const SESSION_COOKIE_OPTIONS = {
  httpOnly: true,
  secure: true,
  sameSite: 'lax',
  path: '/',
} as const;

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

    response.cookie(SESSION_COOKIE_NAME, sessionToken, {
      ...SESSION_COOKIE_OPTIONS,
      expires: expiresAt,
    });

    return user;
  }

  @Get('me')
  @UseGuards(SessionGuard)
  @Header('Cache-Control', 'no-store')
  me(@Req() request: AuthenticatedRequest) {
    return request.user;
  }

  @Post('logout')
  @HttpCode(HttpStatus.NO_CONTENT)
  async logout(
      @Cookies(SESSION_COOKIE_NAME) sessionToken: string | undefined,
      @Res({ passthrough: true }) response: Response,
  ): Promise<void> {
    if (!sessionToken) {
      return;
    }

    await this.authService.logout(sessionToken);
    response.clearCookie(SESSION_COOKIE_NAME, SESSION_COOKIE_OPTIONS);
  }
}