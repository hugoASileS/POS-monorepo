import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { withDisabledInitialNavigation } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { of, throwError } from 'rxjs';
import { SigninComponent } from './signin.component';
import { AuthService } from '../../../../core/services/auth.service';

describe('SigninComponent', () => {
  let fixture: ComponentFixture<SigninComponent>;
  let component: SigninComponent;
  let authService: jest.Mocked<AuthService>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SigninComponent, ReactiveFormsModule],
      providers: [
        provideRouter([], withDisabledInitialNavigation()),
        { provide: AuthService, useValue: { login: jest.fn() } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SigninComponent);
    component = fixture.componentInstance;
    authService = TestBed.inject(AuthService) as jest.Mocked<AuthService>;
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  // ── Formulario ─────────────────────────────────────────────────────────────

  it('el formulario inicia inválido (campos vacíos)', () => {
    expect(component.form.invalid).toBe(true);
  });

  it('es válido con email y contraseña correctos', () => {
    component.form.setValue({ email: 'user@test.com', password: 'pass123' });
    expect(component.form.valid).toBe(true);
  });

  it('es inválido con email malformado', () => {
    component.form.setValue({ email: 'not-an-email', password: 'pass123' });
    expect(component.form.get('email')?.errors?.['email']).toBeTruthy();
  });

  // ── Señales ────────────────────────────────────────────────────────────────

  it('loading inicia en false', () => {
    expect(component.loading()).toBe(false);
  });

  it('errorMsg inicia en null', () => {
    expect(component.errorMsg()).toBeNull();
  });

  it('showPassword inicia en false', () => {
    expect(component.showPassword()).toBe(false);
  });

  it('togglePassword alterna showPassword', () => {
    component.togglePassword();
    expect(component.showPassword()).toBe(true);
    component.togglePassword();
    expect(component.showPassword()).toBe(false);
  });

  // ── onSubmit — formulario inválido ─────────────────────────────────────────

  it('onSubmit marca el formulario como touched si es inválido', () => {
    jest.spyOn(component.form, 'markAllAsTouched');
    component.onSubmit();
    expect(component.form.markAllAsTouched).toHaveBeenCalled();
    expect(authService.login).not.toHaveBeenCalled();
  });

  // ── onSubmit — login exitoso ───────────────────────────────────────────────

  it('onSubmit llama a AuthService.login con las credenciales del formulario', () => {
    authService.login.mockReturnValue(of({} as never));
    component.form.setValue({ email: 'user@test.com', password: 'pass123' });

    component.onSubmit();

    expect(authService.login).toHaveBeenCalledWith({
      email: 'user@test.com',
      password: 'pass123',
    });
  });

  it('navega al índice tras un login exitoso', () => {
    authService.login.mockReturnValue(of({} as never));
    component.form.setValue({ email: 'user@test.com', password: 'pass123' });
    const navigateSpy = jest.spyOn(router, 'navigate').mockResolvedValue(true);

    component.onSubmit();

    expect(navigateSpy).toHaveBeenCalled();
  });

  // ── onSubmit — error ───────────────────────────────────────────────────────

  it('muestra el mensaje de error del servidor en errorMsg', () => {
    authService.login.mockReturnValue(
      throwError(() => ({ error: { message: 'Credenciales inválidas' } }))
    );
    component.form.setValue({ email: 'user@test.com', password: 'wrong' });

    component.onSubmit();

    expect(component.errorMsg()).toBe('Credenciales inválidas');
  });

  it('usa mensaje genérico si el error no tiene message', () => {
    authService.login.mockReturnValue(throwError(() => ({})));
    component.form.setValue({ email: 'user@test.com', password: 'wrong' });

    component.onSubmit();

    expect(component.errorMsg()).toBe('Credenciales inválidas');
  });

  it('restablece loading a false tras un error', () => {
    authService.login.mockReturnValue(throwError(() => ({})));
    component.form.setValue({ email: 'user@test.com', password: 'wrong' });

    component.onSubmit();

    expect(component.loading()).toBe(false);
  });
});
