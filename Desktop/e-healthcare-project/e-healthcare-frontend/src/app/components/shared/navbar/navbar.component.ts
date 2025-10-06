// src/app/components/shared/navbar/navbar.component.ts
import { Component } from '@angular/core';
import { Router } from '@angular/router';

/**
 * Navigation bar component
 * Provides navigation links and branding
 */
@Component({
  selector: 'app-navbar',
 standalone:false,
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  
  constructor(private router: Router) {}
  
  /**
   * Check if the current route is active
   * @param route Route to check
   * @returns boolean indicating if route is active
   */
  isRouteActive(route: string): boolean {
    return this.router.url.includes(route);
  }
}
