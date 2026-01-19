import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, retry } from 'rxjs/operators';
import { Pizza } from '../../shared/classes/pizza';

@Injectable({
  providedIn: 'root',
})
export class PizzaService {
  private readonly baseUrl = 'http://localhost:3000/api';

  constructor(private readonly http: HttpClient) {}

  getPizzas(): Observable<Pizza[]> {
    return this.http
      .get<Pizza[]>(`${this.baseUrl}/pizzas`)
      .pipe(retry(1), catchError(this.handleError));
  }

  getPizzaById(id: number): Observable<Pizza> {
    return this.http
      .get<Pizza>(`${this.baseUrl}/pizzas/${id}`)
      .pipe(retry(1), catchError(this.handleError));
  }

  createPizza(pizza: Partial<Pizza>): Observable<Pizza> {
    return this.http
      .post<Pizza>(`${this.baseUrl}/pizzas`, pizza)
      .pipe(catchError(this.handleError));
  }

  updatePizza(id: number, pizza: Partial<Pizza>): Observable<Pizza> {
    return this.http
      .put<Pizza>(`${this.baseUrl}/pizzas/${id}`, pizza)
      .pipe(catchError(this.handleError));
  }

  deletePizza(id: number): Observable<{ message: string }> {
    return this.http
      .delete<{ message: string }>(`${this.baseUrl}/pizzas/${id}`)
      .pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse) {
    const message = error.error?.message || error.statusText || 'Unknown error';
    return throwError(() => new Error(message));
  }
}
