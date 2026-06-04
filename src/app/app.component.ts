import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Finspire Software Solutions';
  showNavFooter = true;

  constructor(private router: Router) {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        // Hide nav and footer for login, signup, forgot-password, and admin routes
        const hiddenRoutes = ['/login', '/signup', '/forgot-password', '/admin'];
        this.showNavFooter = !hiddenRoutes.some(route => event.urlAfterRedirects.includes(route));
      }
    });
  }
}
