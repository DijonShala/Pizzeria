import { Inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BROWSER_STORAGE } from '../../shared/classes/storage';
import { AuthResponse } from '../../shared/classes/auth';
import { catchError, Observable, tap, throwError } from 'rxjs';
import { User } from '../../shared/classes/user';

const TOKEN_KEY = 'token';

@Injectable({
  providedIn: 'root',
})
export class AuthenticationService {
  private baseUrl = 'http://localhost:3000/api';

  constructor(
    @Inject(BROWSER_STORAGE) private readonly storage: Storage,
    private readonly http: HttpClient,
  ) {}

  login(credentials: {
    username: string;
    password: string;
  }): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.baseUrl}/login`, credentials)
      .pipe(
        tap((res) => this.saveToken(res.token)),
        catchError(this.handleError),
      );
  }

  register(payload: {
    username: string;
    password: string;
    role?: 'admin' | 'basic';
  }): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.baseUrl}/register`, payload)
      .pipe(
        tap((res) => this.saveToken(res.token)),
        catchError(this.handleError),
      );
  }

  private saveToken(token: string): void {
    this.storage.setItem(TOKEN_KEY, token);
  }

  getToken(): string | null {
    return this.storage.getItem(TOKEN_KEY);
  }

  logout(): void {
    this.storage.removeItem(TOKEN_KEY);
  }

  public isLoggedIn(): boolean {
    const token = this.getToken();
    if (!token) return false;
    else return true;
  }

  private handleError(error: any) {
    const message =
      error?.error?.message || error?.statusText || 'Unknown error';
    return throwError(() => new Error(message));
  }
}
