import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { v4 as uuid } from 'uuid';
import { JsonStoreService } from '../common/json-store.service';
import { User } from '../common/types';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly store: JsonStoreService,
    private readonly jwt: JwtService,
  ) {}

  private getUsers(): User[] {
    return this.store.read<User[]>('users.json');
  }

  private saveUsers(users: User[]): void {
    this.store.write('users.json', users);
  }

  async register(dto: RegisterDto) {
    const users = this.getUsers();
    if (users.some((u) => u.email === dto.email)) {
      throw new ConflictException('E-mail já cadastrado');
    }

    const user: User = {
      id: uuid(),
      name: dto.name,
      email: dto.email,
      password: await bcrypt.hash(dto.password, 10),
      role: 'user',
    };

    users.push(user);
    this.saveUsers(users);

    return this.buildAuthResponse(user);
  }

  async login(dto: LoginDto) {
    const user = this.getUsers().find((u) => u.email === dto.email);
    if (!user) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    const valid = await bcrypt.compare(dto.password, user.password);
    if (!valid) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    return this.buildAuthResponse(user);
  }

  async me(userId: string) {
    const user = this.getUsers().find((u) => u.id === userId);
    if (!user) {
      throw new UnauthorizedException();
    }
    return this.sanitize(user);
  }

  private buildAuthResponse(user: User) {
    const payload = { sub: user.id, email: user.email, role: user.role };
    return {
      accessToken: this.jwt.sign(payload),
      user: this.sanitize(user),
    };
  }

  private sanitize(user: User) {
    const { password: _, ...rest } = user;
    return rest;
  }
}
