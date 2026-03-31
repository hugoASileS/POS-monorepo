import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter, Router } from '@angular/router';
import { AuthService } from './auth.service';

const API = 'http://localhost:3000/api/auth';
const TOKENS = { accessToken: 'acc', refreshToken: 'ref' };

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;
  let router: Router;

  beforeEach(() => {
    localStorage.clear();

    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        AuthService,
      ],
    });

    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
    router = TestBed.inject(Router);
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  // ── login ──────────────────────────────────────────────────────────────────

  describe('login()', () => {
    it('POST a /auth/login con las credenciales correctas', () => {
      service.login({ email: 'a@b.com', password: 'pass' }).subscribe();

      const req = httpMock.expectOne(`${API}/login`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual({ email: 'a@b.com', password: 'pass' });
      req.flush(TOKENS);
    });

    it('guarda tokens en localStorage al hacer login', () => {
      service.login({ email: 'a@b.com', password: 'pass' }).subscribe();

      httpMock.expectOne(`${API}/login`).flush(TOKENS);

      expect(localStorage.getItem('pos_access_token')).toBe('acc');
      expect(localStorage.getItem('pos_refresh_token')).toBe('ref');
      expect(localStorage.getItem('authorized')).toBe('true');
    });

    it('propaga el error si el servidor responde con error', fakeAsync(() => {
      let caught: unknown;
      service.login({ email: 'a@b.com', password: 'wrong' }).subscribe({
        error: (e) => { caught = e; },
      });

      httpMock.expectOne(`${API}/login`).error(new ErrorEvent('Unauthorized'));
      tick();

      expect(caught).toBeTruthy();
      expect(localStorage.getItem('pos_access_token')).toBeNull();
    }));
  });

  // ── isAuthenticated ────────────────────────────────────────────────────────

  describe('isAuthenticated()', () => {
    it('devuelve false cuando no hay token', () => {
      expect(service.isAuthenticated()).toBe(false);
    });

    it('devuelve true cuando hay token', () => {
      localStorage.setItem('pos_access_token', 'tok');
      expect(service.isAuthenticated()).toBe(true);
    });
  });

  // ── logout ─────────────────────────────────────────────────────────────────

  describe('logout()', () => {
    it('limpia tokens de localStorage', () => {
      localStorage.setItem('pos_access_token', 'tok');
      localStorage.setItem('pos_refresh_token', 'ref');
      localStorage.setItem('authorized', 'true');

      const navigateSpy = jest.spyOn(router, 'navigate').mockResolvedValue(true);
      service.logout();

      expect(localStorage.getItem('pos_access_token')).toBeNull();
      expect(localStorage.getItem('pos_refresh_token')).toBeNull();
      expect(localStorage.getItem('authorized')).toBeNull();
      navigateSpy.mockRestore();
    });

    it('navega a /signin tras logout', () => {
      const navigateSpy = jest.spyOn(router, 'navigate').mockResolvedValue(true);

      service.logout();

      expect(navigateSpy).toHaveBeenCalledWith(['/signin']);
      navigateSpy.mockRestore();
    });

    it('resetea currentUser a null', () => {
      jest.spyOn(router, 'navigate').mockResolvedValue(true);
      service.logout();
      expect(service.currentUser()).toBeNull();
    });
  });

  // ── refreshToken ───────────────────────────────────────────────────────────

  describe('refreshToken()', () => {
    it('POST a /auth/refresh con el token almacenado', () => {
      localStorage.setItem('pos_refresh_token', 'old_ref');

      service.refreshToken().subscribe();

      const req = httpMock.expectOne(`${API}/refresh`);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual({ refreshToken: 'old_ref' });
      req.flush(TOKENS);
    });

    it('guarda los nuevos tokens tras el refresh', () => {
      localStorage.setItem('pos_refresh_token', 'old_ref');
      service.refreshToken().subscribe();

      httpMock.expectOne(`${API}/refresh`).flush({ accessToken: 'new_acc', refreshToken: 'new_ref' });

      expect(localStorage.getItem('pos_access_token')).toBe('new_acc');
      expect(localStorage.getItem('pos_refresh_token')).toBe('new_ref');
    });
  });
});
