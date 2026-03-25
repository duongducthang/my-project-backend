import { UsersService } from "./users.service";
import { UpdateMeDto } from "./dto/update-me.dto";
import { ChangePasswordDto } from "./dto/change-password.dto";
import { AddressDto } from "./dto/address.dto";
export declare class UsersController {
    private readonly users;
    constructor(users: UsersService);
    create(createUserDto: any): Promise<{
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
    me(req: any): Promise<{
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
    updateMe(req: any, dto: UpdateMeDto): Promise<{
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
    updateById(id: string, dto: UpdateMeDto): Promise<{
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
    changePassword(req: any, dto: ChangePasswordDto): Promise<{
        ok: boolean;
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
    deleteUser(id: string): Promise<{
        message: string;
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
    listAddresses(req: any): Promise<{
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
    getAddressById(req: any, id: string): Promise<{
        id: string;
        userId: string;
        name: string;
        phone: string;
        createdAt: Date;
        fullAddress: string;
        isDefault: boolean;
    }>;
    createAddress(req: any, dto: AddressDto): Promise<{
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
    updateAddress(req: any, id: string, dto: Partial<AddressDto>): Promise<{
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
    deleteAddress(req: any, id: string): Promise<{
        ok: boolean;
    }>;
}
