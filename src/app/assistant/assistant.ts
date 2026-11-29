import { Component, ElementRef, afterRenderEffect, computed, signal, viewChild } from '@angular/core';
import { Icon } from '../icon';
import { directLink } from '../instagram';
import { PERGUNTAS, Respostas, SAUDACAO, indicar, montarMensagem, validar } from './flow';

interface Mensagem {
  de: 'bot' | 'pessoa';
  texto: string;
}

@Component({
  selector: 'app-assistant',
  imports: [Icon],
  templateUrl: './assistant.html',
})
export class Assistant {
  protected readonly total = PERGUNTAS.length;
  protected readonly directUrl = directLink();
  protected readonly copia = signal<'pendente' | 'copiada' | 'falhou'>('pendente');

  protected readonly aberto = signal(false);
  protected readonly passo = signal(0);
  protected readonly mensagens = signal<Mensagem[]>([]);
  protected readonly respostas = signal<Respostas>({});
  protected readonly rascunho = signal('');
  protected readonly erro = signal('');
  protected readonly digitando = signal(false);

  protected readonly pergunta = computed(() => PERGUNTAS[this.passo()]);
  protected readonly fim = computed(() => this.passo() >= this.total);
  protected readonly mostrarCampo = computed(
    () => !this.fim() && (!this.pergunta().opcoes || this.digitando()),
  );
  protected readonly indicacao = computed(() => indicar(this.respostas()));
  protected readonly resumo = computed(() => montarMensagem(this.respostas()));

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private readonly feed = viewChild<ElementRef<HTMLElement>>('feed');
  private readonly campo = viewChild<ElementRef<HTMLInputElement>>('campo');

  constructor() {
    // Mantém a conversa rolada até o fim e o campo de texto com foco.
    afterRenderEffect(() => {
      this.mensagens();
      this.aberto();
      const feed = this.feed()?.nativeElement;
      if (feed) feed.scrollTop = feed.scrollHeight;
      this.campo()?.nativeElement.focus();
    });
  }

  abrir(): void {
    if (!this.mensagens().length) this.reiniciar();
    this.aberto.set(true);
    // showModal prende o foco, fecha com Esc e devolve o foco ao botão.
    this.dialog().nativeElement.showModal?.();
    document.body.style.overflow = 'hidden';
  }

  fechar(): void {
    this.dialog().nativeElement.close?.();
    this.aoFechar();
  }

  protected aoFechar(): void {
    this.aberto.set(false);
    document.body.style.overflow = '';
  }

  /** O Direct não aceita mensagem pronta no link: as respostas vão pela área de transferência. */
  protected copiar(): void {
    const falhou = () => this.copia.set('falhou');
    // Alguns navegadores internos de aplicativos bloqueiam a cópia automática.
    if (!navigator.clipboard) return falhou();
    navigator.clipboard.writeText(this.resumo()).then(() => this.copia.set('copiada'), falhou);
  }

  protected reiniciar(): void {
    this.copia.set('pendente');
    this.passo.set(0);
    this.respostas.set({});
    this.rascunho.set('');
    this.erro.set('');
    this.digitando.set(false);
    this.mensagens.set([
      { de: 'bot', texto: SAUDACAO },
      { de: 'bot', texto: PERGUNTAS[0].texto('') },
    ]);
  }

  protected escolher(opcao: string): void {
    if (this.pergunta().detalhar?.includes(opcao)) {
      this.digitando.set(true);
      this.rascunho.set(opcao === 'Outro' ? '' : `${opcao}: `);
      this.erro.set('');
      return;
    }
    this.responder(opcao);
  }

  protected enviar(evento: Event): void {
    evento.preventDefault();
    // "Lesão: " sem nada depois vira apenas "Lesão".
    this.responder(this.rascunho().trim().replace(/:$/, ''));
  }

  protected digitar(evento: Event): void {
    this.rascunho.set((evento.target as HTMLInputElement).value);
    this.erro.set('');
  }

  private responder(entrada: string): void {
    const atual = this.pergunta();
    const { valor, erro } = validar(atual, entrada);
    if (!valor) {
      this.erro.set(erro ?? '');
      return;
    }

    this.respostas.update((r) => ({ ...r, [atual.chave]: valor }));
    this.rascunho.set('');
    this.erro.set('');
    this.digitando.set(false);
    this.passo.update((p) => p + 1);

    const nome = this.respostas().nome?.split(' ')[0] ?? '';
    const proxima = this.fim()
      ? `${nome}, anotei tudo! ${this.indicacao().texto}`
      : this.pergunta().texto(nome);
    const avisoSaude =
      atual.chave === 'saude' && valor !== 'Nenhum'
        ? [{ de: 'bot' as const, texto: 'Anotado. Antes de começar a treinar, peça a liberação do seu médico.' }]
        : [];

    this.mensagens.update((m) => [
      ...m,
      { de: 'pessoa', texto: valor },
      ...avisoSaude,
      { de: 'bot', texto: proxima },
    ]);
  }
}
