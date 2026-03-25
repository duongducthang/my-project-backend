import { FoodsService } from "./foods.service";
import { CreateFoodDto } from "./dto/create-food.dto";
import { UpdateFoodDto } from "./dto/update-food.dto";
export declare class FoodsController {
    private readonly foods;
    constructor(foods: FoodsService);
    list(category?: string, search?: string): Promise<{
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
    create(dto: CreateFoodDto): Promise<{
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
    update(id: string, dto: UpdateFoodDto): Promise<{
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
