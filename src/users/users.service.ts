import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import * as bcrypt from "bcryptjs";
import { PrismaService } from "../prisma/prisma.service";
import { UpdateMeDto } from "./dto/update-me.dto";
import { ChangePasswordDto } from "./dto/change-password.dto";
import { AddressDto } from "./dto/address.dto";

function publicUser(u: any) {
  return {
    id: u.id,
    email: u.email,
    userName: u.userName,
    fullName: u.fullName,
    phone: u.phone,
    gender: u.gender,
    birthday: u.birthday,
    avatar: u.avatar,
    age: u.age,
    createdAt: u.createdAt,
  };
}

@Injectable()
export class UsersService {
  [x: string]: any;
  constructor(private readonly prisma: PrismaService) {}

  // ================= USER =================

 async create(dto: any) {
  // Nhớ hash mật khẩu trước khi lưu
  const passwordHash = await bcrypt.hash(dto.password, 10);
  
  return await this.prisma.user.create({
    data: {
      email: dto.email,
      userName: dto.userName,
      passwordHash: passwordHash, // Khớp với tên trường trong schema.prisma
      // Thêm các trường khác nếu cần (age, gender...)
    },
  });
}
  
  // Thêm vào bên trong class UsersService
  async deleteUser(id: string) {
    // 1. Kiểm tra user có tồn tại không trước khi xóa
    const user = await this.prisma.user.findUnique({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException("Không tìm thấy người dùng để xóa");
    }

    // 2. Thực hiện xóa (Prisma sẽ tự động xóa trong MongoDB)
    await this.prisma.user.delete({
      where: { id },
    });

    return { 
      message: "Xóa người dùng thành công",
      ok: true 
    };
  }

  async me(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        addresses: {
          orderBy: { createdAt: "desc" }, // OK vì schema có
        },
      },
    });

    if (!user) throw new NotFoundException("Not found");

    return {
      user: publicUser(user),
      addresses: user.addresses,
    };
  }
  // Thêm vào UsersService
  async getById(id: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: id },
      include: {
        addresses: true, // Lấy luôn danh sách địa chỉ nếu cần
      },
    });

    if (!user) {
      throw new NotFoundException(`Không tìm thấy người dùng với ID: ${id}`);
    }

    // Trả về dữ liệu đã lọc qua hàm publicUser (đã có trong file của bạn)
    return {
      user: publicUser(user),
      addresses: user.addresses,
    };
  }


// Đổi tên từ updateMe thành update để dùng chung cho cả 2 trường hợp
async update(id: string, dto: UpdateMeDto) {
  const user = await this.prisma.user.update({
    where: { id: id }, // Sử dụng ID truyền vào
    data: {
      ...(dto.email && { email: dto.email }),
      ...(dto.userName && { userName: dto.userName }),
      ...(dto.fullName && { fullName: dto.fullName }),
      ...(dto.phone && { phone: dto.phone }),
      ...(dto.gender && { gender: dto.gender }),
      ...(dto.birthday && { birthday: dto.birthday }),
      ...(dto.avatar && { avatar: dto.avatar }),
      ...(dto.birthday && {
        age: Math.max(
          0,
          new Date().getFullYear() - Number(dto.birthday.split("-")[0] || new Date().getFullYear())
        ),
      }),
    },
  });

  return { user: publicUser(user) };
}

  async changePassword(userId: string, dto: ChangePasswordDto) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) throw new NotFoundException("Not found");

    const ok = await bcrypt.compare(
      dto.currentPassword,
      user.passwordHash
    );

    if (!ok) {
      throw new BadRequestException("Sai mật khẩu hiện tại");
    }

    if (dto.currentPassword === dto.newPassword) {
      throw new BadRequestException("Mật khẩu mới không được trùng");
    }

    const passwordHash = await bcrypt.hash(dto.newPassword, 10);

    await this.prisma.user.update({
      where: { id: userId },
      data: { passwordHash },
    });

    return { ok: true };
  }

  async findAll() {
  const users = await this.prisma.user.findMany({
    include: { addresses: true } // Nếu muốn lấy luôn cả địa chỉ của họ
  });
  
  // Dùng hàm publicUser bạn đã có để ẩn mật khẩu đi
  return users.map(user => publicUser(user));
}

  // ================= ADDRESS =================

  async listAddresses(userId: string) {
    const addresses = await this.prisma.address.findMany({
      where: { userId },
      orderBy: [
        { isDefault: "desc" },
        { createdAt: "desc" },
      ],
    });

    return { addresses };
  }

  async createAddress(userId: string, dto: AddressDto) {
    if (dto.isDefault) {
      await this.prisma.address.updateMany({
        where: { userId, isDefault: true },
        data: { isDefault: false },
      });
    }

    const address = await this.prisma.address.create({
      data: {
        name: dto.name,
        phone: dto.phone,
        fullAddress: dto.fullAddress,
        userId,
        isDefault: dto.isDefault ?? false,
      },
    });

    return { address };
  }

  async updateAddress(
    userId: string,
    addressId: string,
    dto: Partial<AddressDto>
  ) {
    const existing = await this.prisma.address.findFirst({
      where: { id: addressId, userId },
    });

    if (!existing) throw new NotFoundException("Not found");

    if (dto.isDefault) {
      await this.prisma.address.updateMany({
        where: { userId, isDefault: true },
        data: { isDefault: false },
      });
    }

    const address = await this.prisma.address.update({
      where: { id: addressId },
      data: {
        ...(dto.name && { name: dto.name }),
        ...(dto.phone && { phone: dto.phone }),
        ...(dto.fullAddress && { fullAddress: dto.fullAddress }),
        ...(dto.isDefault !== undefined && {
          isDefault: dto.isDefault,
        }),
      },
    });

    return { address };
  }

  // Thêm vào trong class UsersService
  async getAddressById(userId: string, addressId: string) {
  // Thêm dòng kiểm tra này để nếu có lỗi tham số, App không bị sập (Internal Server Error)
  if (!addressId) {
    throw new BadRequestException("Address ID không được để trống");
  }

  const cleanAddressId = addressId.trim();

  const address = await this.prisma.address.findFirst({
    where: {
      id: cleanAddressId,
      userId: userId,
    },
  });

  if (!address) {
    throw new NotFoundException(`Không tìm thấy địa chỉ với ID: ${cleanAddressId}`);
  }

  return address;
}

  async deleteAddress(userId: string, addressId: string) {
    const existing = await this.prisma.address.findFirst({
      where: { id: addressId, userId },
    });

    if (!existing) throw new NotFoundException("Not found");

    await this.prisma.address.delete({
      where: { id: addressId },
    });

    return { ok: true };
  }
}