import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './components/header/header';
import { AdminLoginComponent } from './components/admin-login/admin-login';
import { AdminAuthService } from './services/admin-auth.service';
import { AsyncPipe, NgIf } from '@angular/common';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Header, AdminLoginComponent, AsyncPipe, NgIf],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  isAdminLoggedIn$: Observable<boolean>;

  constructor(public adminAuthService: AdminAuthService) {
    this.isAdminLoggedIn$ = this.adminAuthService.isAdminLoggedIn$;
  }

  ngOnInit(): void {
    this.setRandomSoftBackground();
  }

  private setRandomSoftBackground(): void {
    const hue = Math.floor(Math.random() * 360);
    const softSaturation = Math.floor(Math.random() * 30) + 30;
    const softLightness = Math.floor(Math.random() * 20) + 70;

    const color = `hsl(${hue}, ${softSaturation}%, ${softLightness}%)`;
    document.body.style.backgroundColor = color;
  }

  onAdminLoginSuccess(): void {
    // This method will be called when admin logs in successfully
    // The isAdminLoggedIn$ observable will automatically update
    // and the UI will switch to the main content.
  }
}