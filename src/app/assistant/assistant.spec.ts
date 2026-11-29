import { TestBed } from '@angular/core/testing';
import { CONTATO } from '../content';
import { directLink } from '../instagram';
import { Assistant } from './assistant';
import { PERGUNTAS, indicar, validar } from './flow';

describe('Assistant', () => {
  it('should walk through every question and recommend Fit30 for home training', async () => {
    const fixture = TestBed.createComponent(Assistant);
    const el = fixture.nativeElement as HTMLElement;
    const settle = () => fixture.whenStable();

    el.querySelector<HTMLButtonElement>('.fab')!.click();
    await settle();

    const typed: Record<string, string> = { nome: 'Maria', idade: '30', altura: '1,65', peso: '70' };
    for (const pergunta of PERGUNTAS) {
      if (pergunta.opcoes) {
        el.querySelector<HTMLButtonElement>('.opcao')!.click();
      } else {
        const input = el.querySelector('input')!;
        input.value = typed[pergunta.chave];
        input.dispatchEvent(new Event('input'));
        el.querySelector('form')!.dispatchEvent(new Event('submit'));
      }
      await settle();
    }

    expect(el.textContent).toContain('165 cm');
    expect(el.textContent).toContain('anotei tudo');
    expect(el.querySelector('a[href="#fit30"]')).toBeTruthy();
  });

  it('should build the Direct link from the username', () => {
    expect(directLink()).toBe('');
    CONTATO.instagram = '@usuario.teste';
    expect(directLink()).toBe('https://ig.me/m/usuario.teste');
    CONTATO.instagram = '';
  });

  it('should reject out of range numbers', () => {
    const idade = PERGUNTAS.find((p) => p.chave === 'idade')!;
    expect(validar(idade, 'abc').erro).toBeTruthy();
    expect(validar(idade, '500').erro).toBeTruthy();
    expect(validar(idade, '30').valor).toBe('30 anos');
  });

  it('should not push a weight loss program for muscle gain', () => {
    expect(indicar({ objetivo: 'Ganhar massa muscular', local: 'Na academia' }).programaId).toBeUndefined();
  });
});
