import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
  light = false;

  constructor() {
    try {
      this.light = localStorage.getItem('portfolio-theme') === 'light';
    } catch { /* Browser storage can be disabled. */ }
    this.applyTheme();
  }

  toggleTheme(): void {
    this.light = !this.light;
    this.applyTheme();
    try {
      localStorage.setItem('portfolio-theme', this.light ? 'light' : 'dark');
    } catch { /* The theme still applies for this visit. */ }
  }

  private applyTheme(): void {
    document.documentElement.dataset['bsTheme'] = this.light ? 'light' : 'dark';
  }
}
