// src/app/app.component.ts
import { Component } from '@angular/core';
import { NavbarComponent } from "./components/shared/navbar/navbar.component";

/**
 * Root component of the E-Healthcare application
 * Contains the main layout with navigation and router outlet
 */
@Component({
  selector: 'app-root',
  standalone:false,
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  //imports: [NavbarComponent]
})
export class AppComponent {
  title = 'E-Healthcare Management System';
}
