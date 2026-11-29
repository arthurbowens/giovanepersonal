import { CONTATO } from './content';

const usuario = () => CONTATO.instagram.trim().replace(/^@/, '');

/** Abre a conversa no Direct. Vazio enquanto o usuário não for preenchido. */
export function directLink(): string {
  return usuario() ? `https://ig.me/m/${usuario()}` : '';
}

export function perfilLink(): string {
  return usuario() ? `https://www.instagram.com/${usuario()}/` : '';
}
