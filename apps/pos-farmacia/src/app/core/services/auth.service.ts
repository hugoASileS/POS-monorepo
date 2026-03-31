import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { tap } from 'rxjs/operators';
import { AuthTokens, LoginCredentials, Usuario } from '@pos/domain/shared';
import { environment } from '../../../environments/environment';

export interface RegisterCredentials {
  nombre: string;
  apellido: string;
  email: string;
  password: string;
  rol: string;
}

const TOKEN_KEY = 'pos_access_token';
const REFRESH_KEY = 'pos_refresh_token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  readonly currentUser = signal<Usuario | null>(null);

  private readonly apiUrl = `${environment.apiBaseUrl}/auth`;

  login(credentials: LoginCredentials) {
    return this.http
      .post<AuthTokens>(`${this.apiUrl}/login`, credentials)
      .pipe(tap((tokens) => this.saveTokens(tokens)));
  }

  register(credentials: RegisterCredentials) {
    return this.http
      .post<AuthTokens>(`${this.apiUrl}/register`, credentials)
      .pipe(tap((tokens) => this.saveTokens(tokens)));
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_KEY);
    localStorage.removeItem('authorized');
    this.currentUser.set(null);
    this.router.navigate(['/signin']);
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem(TOKEN_KEY);
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  refreshToken() {
    const refresh = localStorage.getItem(REFRESH_KEY);
    return this.http
      .post<AuthTokens>(`${this.apiUrl}/refresh`, { refreshToken: refresh })
      .pipe(tap((tokens) => this.saveTokens(tokens)));
  }

  private saveTokens(tokens: AuthTokens): void {
    localStorage.setItem(TOKEN_KEY, tokens.accessToken);
    localStorage.setItem(REFRESH_KEY, tokens.refreshToken);
    // 'authorized' es la clave que usa el AuthGuard del template
    localStorage.setItem('authorized', 'true');
  }
}
