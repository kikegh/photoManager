import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AdminAuthService {
  private readonly ADMIN_USERNAME = 'admin';
  private readonly ADMIN_PASSWORD = 'password'; // In a real app, never hardcode passwords!

  private _isAdminLoggedIn = new BehaviorSubject<boolean>(false);
  isAdminLoggedIn$: Observable<boolean> = this._isAdminLoggedIn.asObservable();

  constructor() {
    // Check if admin is already logged in (e.g., from a previous session)
    const loggedIn = localStorage.getItem('isAdminLoggedIn') === 'true';
    this._isAdminLoggedIn.next(loggedIn);
  }

  login(username: string, password: string): Observable<boolean> {
    // Simulate API call with a delay
    return of(username === this.ADMIN_USERNAME && password === this.ADMIN_PASSWORD).pipe(
      delay(500), // Simulate network delay
      tap(success => {
        this._isAdminLoggedIn.next(success);
        if (success) {
          localStorage.setItem('isAdminLoggedIn', 'true');
        }
      })
    );
  }

  logout(): void {
    this._isAdminLoggedIn.next(false);
    localStorage.removeItem('isAdminLoggedIn');
  }
}
