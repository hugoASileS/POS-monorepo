import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router, withDisabledInitialNavigation } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { of, throwError } from 'rxjs';
import { RegisterComponent } from './register.component';
import { AuthService } from '../../../../core/services/auth.service';

describe('RegisterComponent', () => {
  let fixture: ComponentFixture<RegisterComponent>;
  let component: RegisterComponent;
  let authService: jest.Mocked<AuthService>;
  let router: Router;

  const validPayload = {
    nombre: 'Ana',
    apellido: 'García',
    email: 'ana@farmacia.com',
    password: 'pass123',
    confirmPwd: 'pass123',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterComponent, ReactiveFormsModule],
      providers: [
        provideRouter([], withDisabledInitialNavigation()),
        { provide: AuthService, useValue: { register: jest.fn() } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(RegisterComponent);
    component = fixture.componentInstance;
    authService = TestBed.inject(AuthService) as jest.Mocked<AuthService>;
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  // ── Formulario ─────────────────────────────────────────────────────────────

  it('el formulario inicia inválido', () => {
    expect(component.form.invalid).toBe(true);
  });

  it('es válido con todos los campos correctos', () => {
    component.form.setValue(validPayload);
    expect(component.form.valid).toBe(true);
  });

  it('es inválido si nombre tiene menos de 2 caracteres', () => {
    component.form.setValue({ ...validPayload, nombre: 'A' });
    expect(component.form.get('nombre')?.invalid).toBe(true);
  });

  it('es inválido con email malformado', () => {
    component.form.setValue({ ...validPayload, email: 'not-email' });
    expect(component.form.get('email')?.errors?.['email']).toBeTruthy();
  });

  it('es inválido si la contraseña tiene menos de 6 caracteres', () => {
    component.form.setValue({ ...validPayload, password: '123', confirmPwd: '123' });
    expect(component.form.get('password')?.errors?.['minlength']).toBeTruthy();
  });

  it('el validador de grupo detecta contraseñas distintas', () => {
    component.form.setValue({ ...validPayload, confirmPwd: 'diferente' });
    expect(component.form.errors?.['mismatch']).toBeTruthy();
  });

  it('no hay error de mismatch cuando las contraseñas coinciden', () => {
    component.form.setValue(validPayload);
    expect(component.form.errors).toBeNull();
  });

  // ── Señales ────────────────────────────────────────────────────────────────

  it('showPassword inicia como [false, false]', () => {
    expect(component.showPassword()).toEqual([false, false]);
  });

  it('togglePassword(0) alterna el primer índice', () => {
    component.togglePassword(0);
    expect(component.showPassword()[0]).toBe(true);
    expect(component.showPassword()[1]).toBe(false);
  });

  it('togglePassword(1) alterna el segundo índice', () => {
    component.togglePassword(1);
    expect(component.showPassword()[1]).toBe(true);
    expect(component.showPassword()[0]).toBe(false);
  });

  // ── submit — formulario inválido ───────────────────────────────────────────

  it('submit no llama al servicio si el formulario es inválido', () => {
    component.submit();
    expect(authService.register).not.toHaveBeenCalled();
  });

  it('submit marca el formulario como touched si es inválido', () => {
    jest.spyOn(component.form, 'markAllAsTouched');
    component.submit();
    expect(component.form.markAllAsTouched).toHaveBeenCalled();
  });

  // ── submit — registro exitoso ──────────────────────────────────────────────

  it('siempre envía rol=admin (cuenta inicial del sistema)', () => {
    authService.register.mockReturnValue(of({} as never));
    component.form.setValue(validPayload);

    component.submit();

    expect(authService.register).toHaveBeenCalledWith(
      expect.objectContaining({ rol: 'admin' })
    );
  });

  it('no envía confirmPwd al servicio', () => {
    authService.register.mockReturnValue(of({} as never));
    component.form.setValue(validPayload);

    component.submit();

    const call = (authService.register as jest.Mock).mock.calls[0][0];
    expect(call).not.toHaveProperty('confirmPwd');
  });

  it('navega tras registro exitoso', () => {
    authService.register.mockReturnValue(of({} as never));
    component.form.setValue(validPayload);
    const navigateSpy = jest.spyOn(router, 'navigate').mockResolvedValue(true);

    component.submit();

    expect(navigateSpy).toHaveBeenCalled();
  });

  // ── submit — error ─────────────────────────────────────────────────────────

  it('muestra el mensaje de error del servidor', () => {
    authService.register.mockReturnValue(
      throwError(() => ({ error: { message: 'El email ya está registrado' } }))
    );
    component.form.setValue(validPayload);

    component.submit();

    expect(component.errorMsg()).toBe('El email ya está registrado');
  });

  it('usa mensaje genérico si el servidor no devuelve message', () => {
    authService.register.mockReturnValue(throwError(() => ({})));
    component.form.setValue(validPayload);

    component.submit();

    expect(component.errorMsg()).toBeTruthy();
  });

  it('restablece loading a false tras un error', () => {
    authService.register.mockReturnValue(throwError(() => ({})));
    component.form.setValue(validPayload);

    component.submit();

    expect(component.loading()).toBe(false);
  });
});
