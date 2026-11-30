import { QueryFailedError } from 'typeorm';

export const PG_UNIQUE_VIOLATION = '23505';

type PgErrorDetails = {
    code: string;
    constraint: string | undefined;
};

export function getPgErrorDetails(error: unknown): PgErrorDetails | undefined {
    if (!(error instanceof QueryFailedError)) {
        return undefined;
    }

    const { driverError } = error;

    if (!('code' in driverError) || typeof driverError.code !== 'string') {
        return undefined;
    }

    const constraint =
        'constraint' in driverError && typeof driverError.constraint === 'string'
            ? driverError.constraint
            : undefined;

    return { code: driverError.code, constraint };
}