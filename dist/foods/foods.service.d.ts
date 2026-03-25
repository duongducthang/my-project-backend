import { PrismaService } from "../prisma/prisma.service";
export declare class FoodsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    list(query: {
        category?: string;
        search?: string;
    }): Promise<{
        foods: {
            id: string;
            desc: string | null;
            createdAt: Date;
            fullDesc: string | null;
            title: string;
            kcal: number;
            category: string;
            imageUrl: string | null;
            details: import("@prisma/client/runtime/library").JsonValue | null;
        }[];
    }>;
    get(id: string): Promise<{
        food: {
            id: string;
            desc: string | null;
            createdAt: Date;
            fullDesc: string | null;
            title: string;
            kcal: number;
            category: string;
            imageUrl: string | null;
            details: import("@prisma/client/runtime/library").JsonValue | null;
        };
    }>;
    create(dto: any): Promise<{
        food: {
            id: string;
            desc: string | null;
            createdAt: Date;
            fullDesc: string | null;
            title: string;
            kcal: number;
            category: string;
            imageUrl: string | null;
            details: import("@prisma/client/runtime/library").JsonValue | null;
        };
    }>;
    update(id: string, dto: any): Promise<{
        food: {
            id: string;
            desc: string | null;
            createdAt: Date;
            fullDesc: string | null;
            title: string;
            kcal: number;
            category: string;
            imageUrl: string | null;
            details: import("@prisma/client/runtime/library").JsonValue | null;
        };
    }>;
    remove(id: string): Promise<{
        message: string;
    }>;
}
