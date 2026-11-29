import { Component, signal } from '@angular/core';
import { Assistant } from './assistant/assistant';
import { DORES, DUVIDAS, PASSOS, PROGRAMAS } from './content';
import { Icon } from './icon';
import { directLink, perfilLink } from './instagram';

@Component({
  selector: 'app-root',
  imports: [Assistant, Icon],
  templateUrl: './app.html',
  host: {
    '(document:keydown.escape)': 'closeMenu()',
  },
})
export class App {
  protected readonly programas = PROGRAMAS;
  protected readonly dores = DORES;
  protected readonly passos = PASSOS;
  protected readonly duvidas = DUVIDAS;
  protected readonly perfilUrl = perfilLink();
  protected readonly directUrl = directLink();
  protected readonly ano = new Date().getFullYear();

  protected readonly links = [
    { href: '#programas', label: 'Programas' },
    { href: '#como-funciona', label: 'Como funciona' },
    { href: '#sobre', label: 'Sobre' },
    { href: '#duvidas', label: 'Dúvidas' },
  ];

  protected readonly menuOpen = signal(false);

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}
