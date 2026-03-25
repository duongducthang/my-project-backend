import { PrismaService } from "../prisma/prisma.service";
import { UpdateMeDto } from "./dto/update-me.dto";
import { ChangePasswordDto } from "./dto/change-password.dto";
import { AddressDto } from "./dto/address.dto";
export declare class UsersService {
    private readonly prisma;
    [x: string]: any;
    constructor(prisma: PrismaService);
    create(dto: any): Promise<{
        id: string;
        userName: string | null;
        fullName: string | null;
        birthday: string | null;
        email: string;
        phone: string | null;
        gender: string | null;
        avatar: string | null;
        age: number | null;
        passwordHash: string;
        createdAt: Date;
    }>;
    deleteUser(id: string): Promise<{
        message: string;
        ok: boolean;
    }>;
    me(userId: string): Promise<{
        user: {
            id: any;
            email: any;
            userName: any;
            fullName: any;
            phone: any;
            gender: any;
            birthday: any;
            avatar: any;
            age: any;
            createdAt: any;
        };
        addresses: {
            id: string;
            userId: string;
            name: string;
            phone: string;
            createdAt: Date;
            fullAddress: string;
            isDefault: boolean;
        }[];
    }>;
    getById(id: string): Promise<{
        user: {
            id: any;
            email: any;
            userName: any;
            fullName: any;
            phone: any;
            gender: any;
            birthday: any;
            avatar: any;
            age: any;
            createdAt: any;
        };
        addresses: {
            id: string;
            userId: string;
            name: string;
            phone: string;
            createdAt: Date;
            fullAddress: string;
            isDefault: boolean;
        }[];
    }>;
    update(id: string, dto: UpdateMeDto): Promise<{
        user: {
            id: any;
            email: any;
            userName: any;
            fullName: any;
            phone: any;
            gender: any;
            birthday: any;
            avatar: any;
            age: any;
            createdAt: any;
        };
    }>;
    changePassword(userId: string, dto: ChangePasswordDto): Promise<{
        ok: boolean;
    }>;
    findAll(): Promise<{
        id: any;
        email: any;
        userName: any;
        fullName: any;
        phone: any;
        gender: any;
        birthday: any;
        avatar: any;
        age: any;
        createdAt: any;
    }[]>;
    listAddresses(userId: string): Promise<{
        addresses: {
            id: string;
            userId: string;
            name: string;
            phone: string;
            createdAt: Date;
            fullAddress: string;
            isDefault: boolean;
        }[];
    }>;
    createAddress(userId: string, dto: AddressDto): Promise<{
        address: {
            id: string;
            userId: string;
            name: string;
            phone: string;
            createdAt: Date;
            fullAddress: string;
            isDefault: boolean;
        };
    }>;
    updateAddress(userId: string, addressId: string, dto: Partial<AddressDto>): Promise<{
        address: {
            id: string;
            userId: string;
            name: string;
            phone: string;
            createdAt: Date;
            fullAddress: string;
            isDefault: boolean;
        };
    }>;
    getAddressById(userId: string, addressId: string): Promise<{
        id: string;
        userId: string;
        name: string;
        phone: string;
        createdAt: Date;
        fullAddress: string;
        isDefault: boolean;
    }>;
    deleteAddress(userId: string, addressId: string): Promise<{
        ok: boolean;
    }>;
}
