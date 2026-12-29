import { Component, Signal, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { routes } from './app.routes';

interface NavItem {
  path: string,
  label: string,
  enabled: Signal<boolean>
}

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected navItems: NavItem[] = routes
    .filter((r) => !r.redirectTo)
    .map((r) => {
      return {
        path: r.path!,
        label: r.data?.['label'] ?? '',
        enabled: r.data?.['enabled']?.() ?? signal(true)
      };
    })
    .filter(Boolean);
}
