import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { getRepositoryToken } from '@nestjs/typeorm';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule } from '@nestjs/config';
import { PassportModule } from '@nestjs/passport';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UserEntity, RolUsuario } from './entities/user.entity';
import { JwtStrategy } from './strategies/jwt.strategy';

/**
 * E2E de autenticación — usa un repositorio en memoria para no requerir BD.
 * Prueba el flujo HTTP completo: validación del body, lógica del servicio y
 * formato de la respuesta JSON.
 */

const fakeUsers: UserEntity[] = [];

const makeRepoMock = () => ({
  findOne: jest.fn(({ where }: { where: { email?: string; id?: string } }) => {
    const user = fakeUsers.find(
      (u) => u.email === where.email || u.id === where.id
    );
    return Promise.resolve(user ?? null);
  }),
  create: jest.fn((dto: Partial<UserEntity>) => Object.assign(new UserEntity(), dto)),
  save: jest.fn(async (user: UserEntity) => {
    // Simula el hash antes de guardar (BeforeInsert no corre fuera de TypeORM real)
    if (user.password && !user.password.startsWith('$2')) {
      const bcrypt = await import('bcryptjs');
      user.password = await bcrypt.hash(user.password, 10);
    }
    user.id = `uuid-${fakeUsers.length + 1}`;
    user.activo = true;
    fakeUsers.push(user);
    return user;
  }),
});

describe('Auth — E2E', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot({ isGlobal: true, ignoreEnvFile: true }),
        PassportModule,
        JwtModule.register({ secret: 'test_secret', signOptions: { expiresIn: '1h' } }),
      ],
      controllers: [AuthController],
      providers: [
        AuthService,
        JwtStrategy,
        { provide: getRepositoryToken(UserEntity), useValue: makeRepoMock() },
      ],
    }).compile();

    app = module.createNestApplication();
    app.useGlobalPipes(new ValidationPipe({ whitelist: true }));
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  // ── POST /auth/register ────────────────────────────────────────────────────

  describe('POST /auth/register', () => {
    const payload = {
      nombre: 'Admin',
      apellido: 'Inicial',
      email: 'admin@farmacia.com',
      password: 'password123',
      rol: 'admin',
    };

    it('registra un nuevo usuario y devuelve 201 con tokens', async () => {
      const res = await request(app.getHttpServer())
        .post('/auth/register')
        .send(payload)
        .expect(201);

      expect(res.body.accessToken).toBeDefined();
      expect(res.body.refreshToken).toBeDefined();
      expect(res.body.user.email).toBe(payload.email);
      expect(res.body.user).not.toHaveProperty('password');
    });

    it('devuelve 409 si el email ya está registrado', async () => {
      await request(app.getHttpServer())
        .post('/auth/register')
        .send(payload)
        .expect(409);
    });

    it('devuelve 400 si faltan campos requeridos', async () => {
      await request(app.getHttpServer())
        .post('/auth/register')
        .send({ email: 'x@x.com' })
        .expect(400);
    });

    it('devuelve 400 con email inválido', async () => {
      await request(app.getHttpServer())
        .post('/auth/register')
        .send({ ...payload, email: 'not-an-email' })
        .expect(400);
    });

    it('devuelve 400 si la contraseña tiene menos de 6 caracteres', async () => {
      await request(app.getHttpServer())
        .post('/auth/register')
        .send({ ...payload, email: 'otro@farmacia.com', password: '123' })
        .expect(400);
    });
  });

  // ── POST /auth/login ───────────────────────────────────────────────────────

  describe('POST /auth/login', () => {
    it('devuelve 200 con tokens usando credenciales correctas', async () => {
      const res = await request(app.getHttpServer())
        .post('/auth/login')
        .send({ email: 'admin@farmacia.com', password: 'password123' })
        .expect(200);

      expect(res.body.accessToken).toBeDefined();
      expect(res.body.refreshToken).toBeDefined();
      expect(res.body.expiresIn).toBe(3600);
    });

    it('devuelve 401 con contraseña incorrecta', async () => {
      await request(app.getHttpServer())
        .post('/auth/login')
        .send({ email: 'admin@farmacia.com', password: 'wrong_password' })
        .expect(401);
    });

    it('devuelve 401 con email que no existe', async () => {
      await request(app.getHttpServer())
        .post('/auth/login')
        .send({ email: 'noexiste@farmacia.com', password: 'password123' })
        .expect(401);
    });

    it('devuelve 400 con email inválido', async () => {
      await request(app.getHttpServer())
        .post('/auth/login')
        .send({ email: 'invalid-email', password: 'password123' })
        .expect(400);
    });

    it('devuelve 400 si falta la contraseña', async () => {
      await request(app.getHttpServer())
        .post('/auth/login')
        .send({ email: 'admin@farmacia.com' })
        .expect(400);
    });
  });
});