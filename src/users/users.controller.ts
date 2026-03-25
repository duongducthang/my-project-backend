import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Put,
  Post,
  Req,
  UseGuards,
} from "@nestjs/common";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { UsersService } from "./users.service";
import { UpdateMeDto } from "./dto/update-me.dto";
import { ChangePasswordDto } from "./dto/change-password.dto";
import { AddressDto } from "./dto/address.dto";

@Controller("users")
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(private readonly users: UsersService) {}

  // ================= USER =================

  // POST /users
  @Post()
  async create(@Body() createUserDto: any) {
    return this.users.create(createUserDto);
  }

  // GET /users/me
  @Get("me")
  me(@Req() req: any) {
    return this.users.me(req.user.userId);
  }

// 1. Giữ nguyên updateMe nhưng gọi hàm update chung
  @Put("me")
  updateMe(@Req() req: any, @Body() dto: UpdateMeDto) {
    // Lấy ID từ token (me)
    return this.users.update(req.user.userId, dto);
  }

  // 2. THÊM MỚI: Route update theo ID bất kỳ
  @Put(":id")
  updateById(@Param("id") id: string, @Body() dto: UpdateMeDto) {
    // Lấy ID trực tiếp từ URL
    return this.users.update(id, dto);
  }

  // PUT /users/me/password
  @Put("me/password")
  changePassword(@Req() req: any, @Body() dto: ChangePasswordDto) {
    return this.users.changePassword(req.user.userId, dto);
  }

  // GET /users/:id
  @Get(":id")
  getById(@Param("id") id: string) {
    return this.users.getById(id);
  }

  // DELETE /users/:id
  @Delete(":id")
  deleteUser(@Param("id") id: string) {
    return this.users.deleteUser(id);
  }

  @Get()
  findAll() {
  return this.users.findAll();
}

  // ================= ADDRESS =================

  // GET /users/me/addresses
  @Get("me/addresses")
  listAddresses(@Req() req: any) {
    return this.users.listAddresses(req.user.userId);
  }

  @Get("me/addresses/detail/:id")
  getAddressById(
    @Req() req: any,
    @Param("id") id: string
  ) {
    return this.users.getAddressById(req.user.userId, id);
  }
  // POST /users/me/addresses
  @Post("me/addresses")
  createAddress(@Req() req: any, @Body() dto: AddressDto) {
    return this.users.createAddress(req.user.userId, dto);
  }

  // PATCH /users/me/addresses/:id
  @Put("me/addresses/:id")
  updateAddress(
    @Req() req: any,
    @Param("id") id: string,
    @Body() dto: Partial<AddressDto>
  ) {
    return this.users.updateAddress(req.user.userId, id, dto);
  }

  // DELETE /users/me/addresses/:id
  @Delete("me/addresses/:id")
  deleteAddress(@Req() req: any, @Param("id") id: string) {
    return this.users.deleteAddress(req.user.userId, id);
  }
}