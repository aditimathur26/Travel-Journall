import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';

import { AppComponent } from './app/app.component';

/**
 * Application bootstrap entry point.
 * We provide the Angular Router at the root level so navigation works
 * across the whole application (even though this demo uses a single page).
 */
bootstrapApplication(AppComponent, {
  providers: [provideRouter([])],
}).catch((err) => console.error(err));
