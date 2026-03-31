import { Test, TestingModule } from '@nestjs/testing';
import { ConflictException, UnauthorizedException } from '@nestjs/common';
import { getRepositoryToken } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { Repository } from 'typeorm';
import { AuthService } from './auth.service';
import { UserEntity, RolUsuario } from './entities/user.entity';

const mockUser = (): UserEntity => {
  const u = new UserEntity();
  u.id = 'uuid-1';
  u.nombre = 'Ana';
  u.apellido = 'García';
  u.email = 'ana@farmacia.com';
  u.password = '$2b$10$hashedpassword';
  u.rol = RolUsuario.ADMIN;
  u.activo = true;
  u.comparePassword = jest.fn().mockResolvedValue(true);
  return u;
};

describe('AuthService', () => {
  let service: AuthService;
  let repo: jest.Mocked<Repository<UserEntity>>;
  let jwt: jest.Mocked<JwtService>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: getRepositoryToken(UserEntity),
          useValue: {
            findOne: jest.fn(),
            create: jest.fn(),
            save: jest.fn(),
          },
        },
        {
          provide: JwtService,
          useValue: { sign: jest.fn().mockReturnValue('mock.token'), verify: jest.fn() },
        },
        {
          provide: ConfigService,
          useValue: { get: jest.fn().mockReturnValue('secret') },
        },
      ],
    }).compile();

    service = module.get(AuthService);
    repo = module.get(getRepositoryToken(UserEntity));
    jwt = module.get(JwtService);
  });

  // ── login ──────────────────────────────────────────────────────────────────

  describe('login', () => {
    it('devuelve tokens con credenciales correctas', async () => {
      const user = mockUser();
      repo.findOne.mockResolvedValue(user);

      const result = await service.login({ email: user.email, password: 'pass123' });

      expect(result.accessToken).toBe('mock.token');
      expect(result.refreshToken).toBe('mock.token');
      expect(result.user.email).toBe(user.email);
    });

    it('lanza UnauthorizedException si el usuario no existe', async () => {
      repo.findOne.mockResolvedValue(null);

      await expect(
        service.login({ email: 'noexiste@x.com', password: 'pass' })
      ).rejects.toThrow(UnauthorizedException);
    });

    it('lanza UnauthorizedException si la contraseña es incorrecta', async () => {
      const user = mockUser();
      (user.comparePassword as jest.Mock).mockResolvedValue(false);
      repo.findOne.mockResolvedValue(user);

      await expect(
        service.login({ email: user.email, password: 'wrong' })
      ).rejects.toThrow(UnauthorizedException);
    });

    it('lanza UnauthorizedException si el usuario está inactivo', async () => {
      const user = mockUser();
      user.activo = false;
      repo.findOne.mockResolvedValue(user);

      await expect(
        service.login({ email: user.email, password: 'pass123' })
      ).rejects.toThrow(UnauthorizedException);
    });
  });

  // ── register ───────────────────────────────────────────────────────────────

  describe('register', () => {
    it('crea un usuario y devuelve tokens', async () => {
      repo.findOne.mockResolvedValue(null);
      const user = mockUser();
      repo.create.mockReturnValue(user);
      repo.save.mockResolvedValue(user);

      const result = await service.register({
        nombre: 'Ana',
        apellido: 'García',
        email: 'ana@farmacia.com',
        password: 'pass123',
        rol: RolUsuario.ADMIN,
      });

      expect(repo.save).toHaveBeenCalledWith(user);
      expect(result.accessToken).toBe('mock.token');
    });

    it('lanza ConflictException si el email ya está registrado', async () => {
      repo.findOne.mockResolvedValue(mockUser());

      await expect(
        service.register({
          nombre: 'Ana',
          apellido: 'García',
          email: 'ana@farmacia.com',
          password: 'pass123',
          rol: RolUsuario.ADMIN,
        })
      ).rejects.toThrow(ConflictException);
    });

    it('incluye id, nombre, apellido, email y rol en la respuesta', async () => {
      repo.findOne.mockResolvedValue(null);
      const user = mockUser();
      repo.create.mockReturnValue(user);
      repo.save.mockResolvedValue(user);

      const result = await service.register({
        nombre: 'Ana',
        apellido: 'García',
        email: 'ana@farmacia.com',
        password: 'pass123',
        rol: RolUsuario.ADMIN,
      });

      expect(result.user).toEqual(
        expect.objectContaining({ id: user.id, nombre: user.nombre, email: user.email })
      );
    });
  });

  // ── refreshToken ───────────────────────────────────────────────────────────

  describe('refreshToken', () => {
    it('devuelve nuevos tokens con un refresh token válido', async () => {
      const user = mockUser();
      jwt.verify.mockReturnValue({ sub: user.id } as never);
      repo.findOne.mockResolvedValue(user);

      const result = await service.refreshToken('valid.refresh.token');

      expect(result.accessToken).toBe('mock.token');
    });

    it('lanza UnauthorizedException con un refresh token inválido', async () => {
      jwt.verify.mockImplementation(() => { throw new Error('invalid'); });

      await expect(service.refreshToken('bad.token')).rejects.toThrow(UnauthorizedException);
    });
  });
});