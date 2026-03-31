import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { RolUsuario } from './entities/user.entity';

const mockTokensResponse = {
  accessToken: 'access.token',
  refreshToken: 'refresh.token',
  expiresIn: 3600,
  user: { id: 'uuid-1', nombre: 'Ana', apellido: 'García', email: 'ana@farmacia.com', rol: RolUsuario.ADMIN },
};

describe('AuthController', () => {
  let controller: AuthController;
  let service: jest.Mocked<AuthService>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: {
            login: jest.fn().mockResolvedValue(mockTokensResponse),
            register: jest.fn().mockResolvedValue(mockTokensResponse),
            refreshToken: jest.fn().mockResolvedValue(mockTokensResponse),
          },
        },
      ],
    }).compile();

    controller = module.get(AuthController);
    service = module.get(AuthService);
  });

  describe('login', () => {
    it('delega en AuthService.login y retorna tokens', async () => {
      const dto = { email: 'ana@farmacia.com', password: 'pass123' };

      const result = await controller.login(dto);

      expect(service.login).toHaveBeenCalledWith(dto);
      expect(result.accessToken).toBe('access.token');
    });
  });

  describe('register', () => {
    it('delega en AuthService.register y retorna tokens', async () => {
      const dto = {
        nombre: 'Ana',
        apellido: 'García',
        email: 'ana@farmacia.com',
        password: 'pass123',
        rol: RolUsuario.ADMIN,
      };

      const result = await controller.register(dto);

      expect(service.register).toHaveBeenCalledWith(dto);
      expect(result.user.email).toBe('ana@farmacia.com');
    });
  });

  describe('refresh', () => {
    it('delega en AuthService.refreshToken y retorna nuevos tokens', async () => {
      const result = await controller.refresh('refresh.token');

      expect(service.refreshToken).toHaveBeenCalledWith('refresh.token');
      expect(result.accessToken).toBe('access.token');
    });
  });
});