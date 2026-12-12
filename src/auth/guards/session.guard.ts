import { Injectable, type CanActivate, type ExecutionContext } from '@nestjs/common';
import { parseCookie } from 'cookie';
import type { Request } from 'express';
import { AuthService } from '../auth.service.js';
import { SESSION_COOKIE_NAME } from '../session-cookie.js';

export type AuthenticatedRequest = Request & {
    user: Awaited<ReturnType<AuthService['getCurrentUser']>>;
};

@Injectable()
export class SessionGuard implements CanActivate {
    constructor(private readonly authService: AuthService) {}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
        const cookies = parseCookie(request.headers.cookie ?? '');

        request.user = await this.authService.getCurrentUser(
            cookies[SESSION_COOKIE_NAME],
        );

        return true;
    }
}