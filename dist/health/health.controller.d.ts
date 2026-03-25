import { HealthService } from './health.service';
export declare class HealthController {
    private readonly healthService;
    constructor(healthService: HealthService);
    health(): {
        ok: boolean;
        uptime: number;
    };
    getHistory(req: any): Promise<{
        id: string;
        userId: string;
        weight: number;
        height: number | null;
        bmi: number | null;
        date: Date;
    }[]>;
    getDetail(req: any, id: string): Promise<{
        id: string;
        userId: string;
        weight: number;
        height: number | null;
        bmi: number | null;
        date: Date;
    }>;
    trackBMI(req: any, data: any): Promise<{
        id: string;
        userId: string;
        weight: number;
        height: number | null;
        bmi: number | null;
        date: Date;
    }>;
    updateHealth(req: any, id: string, data: any): Promise<{
        id: string;
        userId: string;
        weight: number;
        height: number | null;
        bmi: number | null;
        date: Date;
    }>;
    deleteHealth(req: any, id: string): Promise<{
        id: string;
        userId: string;
        weight: number;
        height: number | null;
        bmi: number | null;
        date: Date;
    }>;
}
