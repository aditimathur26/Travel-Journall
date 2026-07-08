import { Component } from '@angular/core';

import { HomeComponent } from './features/home/home.component';

/**
 * AppComponent.
 *
 * The root component of the application. It simply renders the home
 * page. Keeping the root thin makes it easy to add routing later
 * (e.g. swapping <app-home /> for a <router-outlet />).
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HomeComponent],
  template: '<app-home />',
})
export class AppComponent {}
