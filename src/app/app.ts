import { Component, signal } from '@angular/core';
import { CONTATO, DORES, DUVIDAS, PASSOS, PROGRAMAS, Programa } from './content';
import { Icon } from './icon';

@Component({
  selector: 'app-root',
  imports: [Icon],
  templateUrl: './app.html',
  host: {
    '(window:scroll)': 'onScroll()',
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
  protected readonly showStickyCta = signal(false);

  protected readonly whatsappUrl = this.whatsapp(
    'Olá, Giovane! Vim pelo site e quero saber qual programa é ideal para mim.',
  );

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }

  protected onScroll(): void {
    this.showStickyCta.set(window.scrollY > 600);
  }

  /** Checkout do programa; sem ele, WhatsApp; sem ambos, volta para a seção de programas. */
  protected buyUrl(programa: Programa): string {
    return (
      programa.checkoutUrl ||
      this.whatsapp(`Olá, Giovane! Quero entrar no programa ${programa.nome}.`) ||
      '#programas'
    );
  }

  private whatsapp(mensagem: string): string {
    return CONTATO.whatsapp
      ? `https://wa.me/${CONTATO.whatsapp}?text=${encodeURIComponent(mensagem)}`
      : '';
  }
}
