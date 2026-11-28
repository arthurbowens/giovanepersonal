import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { PROGRAMAS } from './content';

describe('App', () => {
  async function render() {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  it('should render the headline and both programs', async () => {
    const { el } = await render();
    expect(el.querySelector('h1')?.textContent).toContain('cabe na sua rotina');
    for (const programa of PROGRAMAS) {
      expect(el.querySelector(`#${programa.id}`)).toBeTruthy();
    }
  });

  it('should open and close the mobile menu', async () => {
    const { fixture, el } = await render();

    el.querySelector<HTMLButtonElement>('button[aria-controls="menu-mobile"]')!.click();
    await fixture.whenStable();
    expect(el.querySelector('#menu-mobile')).toBeTruthy();

    el.querySelector<HTMLAnchorElement>('#menu-mobile a')!.click();
    await fixture.whenStable();
    expect(el.querySelector('#menu-mobile')).toBeFalsy();
  });
});
