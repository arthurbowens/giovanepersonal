import { Component, signal } from '@angular/core';
import { Assistant } from './assistant/assistant';
import { CONTATO, DORES, DUVIDAS, PASSOS, PROGRAMAS, Programa } from './content';
import { Icon } from './icon';
import { whatsappLink } from './whatsapp';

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
  protected readonly instagram = CONTATO.instagram;
  protected readonly ano = new Date().getFullYear();

  protected readonly links = [
    { href: '#programas', label: 'Programas' },
    { href: '#como-funciona', label: 'Como funciona' },
    { href: '#sobre', label: 'Sobre' },
    { href: '#duvidas', label: 'Dúvidas' },
  ];

  protected readonly menuOpen = signal(false);

  protected readonly whatsappUrl = whatsappLink(
    'Olá, Giovane! Vim pelo site e quero saber qual programa é ideal para mim.',
  );

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  /** Checkout do programa; sem ele, WhatsApp; sem ambos, volta para a seção de programas. */
  protected buyUrl(programa: Programa): string {
    return (
      programa.checkoutUrl ||
      whatsappLink(`Olá, Giovane! Quero entrar no programa ${programa.nome}.`) ||
      '#programas'
    );
  }
}
