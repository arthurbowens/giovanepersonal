import { CONTATO } from './content';

/** Link do WhatsApp com a mensagem pronta. Vazio enquanto o número não for preenchido. */
export function whatsappLink(mensagem: string): string {
  return CONTATO.whatsapp
    ? `https://wa.me/${CONTATO.whatsapp}?text=${encodeURIComponent(mensagem)}`
    : '';
}
