import { PrismaService } from '../prisma/prisma.service';
export declare class HealthService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(userId: string): Promise<{
        id: string;
        userId: string;
        weight: number;
        height: number | null;
        bmi: number | null;
        date: Date;
    }[]>;
    findOne(userId: string, id: string): Promise<{
        id: string;
        userId: string;
        weight: number;
        height: number | null;
        bmi: number | null;
        date: Date;
    }>;
    create(userId: string, dto: any): Promise<{
        id: string;
        userId: string;
        weight: number;
        height: number | null;
        bmi: number | null;
        date: Date;
    }>;
    update(userId: string, id: string, dto: any): Promise<{
        id: string;
        userId: string;
        weight: number;
        height: number | null;
        bmi: number | null;
        date: Date;
    }>;
    remove(userId: string, id: string): Promise<{
        id: string;
        userId: string;
        weight: number;
        height: number | null;
        bmi: number | null;
        date: Date;
    }>;
}
