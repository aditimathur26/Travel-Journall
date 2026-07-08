import { Component, signal } from '@angular/core';

/**
 * HeaderComponent.
 *
 * A sticky top navigation bar with a logo and a list of links.
 * On small screens the links collapse into a hamburger menu that is
 * toggled with a signal — a great example of Angular Signals in action.
 */
@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  /** Whether the mobile menu is currently open. */
  readonly isMenuOpen = signal(false);

  /** Navigation links shown in the bar. */
  readonly links = [
    { label: 'Home', href: '#home' },
    { label: 'Stories', href: '#stories' },
    { label: 'Packages', href: '#packages' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  /** Toggle the mobile menu open/closed. */
  toggleMenu(): void {
    this.isMenuOpen.update((open) => !open);
  }

  /** Close the mobile menu — called when a link is tapped. */
  closeMenu(): void {
    this.isMenuOpen.set(false);
  }
}
