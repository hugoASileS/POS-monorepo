import { Component, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { routes } from '../../../../core/core.index';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
  imports: [RouterLink, CommonModule, ReactiveFormsModule],
})
export class RegisterComponent {
  public routes = routes;

  readonly showPassword = signal<boolean[]>([false, false]);
  readonly loading = signal(false);
  readonly errorMsg = signal('');

  readonly form: FormGroup;

  constructor(
    private readonly router: Router,
    private readonly authService: AuthService,
    fb: FormBuilder
  ) {
    this.form = fb.group(
      {
        nombre:     ['', [Validators.required, Validators.minLength(2)]],
        apellido:   ['', Validators.required],
        email:      ['', [Validators.required, Validators.email]],
        password:   ['', [Validators.required, Validators.minLength(6)]],
        confirmPwd: ['', Validators.required],
      },
      { validators: this.passwordsMatch }
    );
  }

  togglePassword(index: number): void {
    this.showPassword.update((arr) => {
      const copy = [...arr];
      copy[index] = !copy[index];
      return copy;
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.errorMsg.set('');

    const { nombre, apellido, email, password } = this.form.getRawValue();

    // El registro público siempre crea la cuenta de administrador inicial.
    // Los demás usuarios se agregan por un admin desde /configuracion/usuarios.
    this.authService.register({ nombre, apellido, email, password, rol: 'admin' }).subscribe({
      next: () => this.router.navigate([routes.index]),
      error: (err) => {
        this.loading.set(false);
        this.errorMsg.set(err?.error?.message ?? 'Error al registrarse. Intenta de nuevo.');
      },
    });
  }

  private passwordsMatch(group: FormGroup) {
    const pwd = group.get('password')?.value;
    const confirm = group.get('confirmPwd')?.value;
    return pwd === confirm ? null : { mismatch: true };
  }
}
