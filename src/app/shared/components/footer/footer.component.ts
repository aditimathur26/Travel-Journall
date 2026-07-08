import { Component } from '@angular/core';

/**
 * FooterComponent.
 *
 * The site footer with a logo, quick links, social icons, and a
 * copyright line. The current year is computed at runtime so the
 * copyright never goes stale.
 */
@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  /** Current year, used in the copyright line. */
  readonly year = new Date().getFullYear();

  /** Quick links shown in the footer. */
  readonly links = [
    { label: 'Home', href: '#home' },
    { label: 'Stories', href: '#stories' },
    { label: 'Packages', href: '#packages' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ];

  /** Social media links. */
  readonly socials = [
    { label: 'Instagram', href: '#', icon: 'instagram' },
    { label: 'Twitter', href: '#', icon: 'twitter' },
    { label: 'Facebook', href: '#', icon: 'facebook' },
    { label: 'YouTube', href: '#', icon: 'youtube' },
  ];
}
