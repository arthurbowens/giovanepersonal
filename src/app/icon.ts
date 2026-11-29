import { Component, computed, inject, input } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import {
  ArrowRight,
  CalendarDays,
  Check,
  CircleQuestionMark,
  Clock,
  Dumbbell,
  Footprints,
  GraduationCap,
  HeartPulse,
  House,
  Infinity as InfinityIcon,
  MapPin,
  Menu,
  MessageCircle,
  Plus,
  RefreshCw,
  Salad,
  Send,
  Target,
  Users,
  X,
} from 'lucide-static';

const ICONS: Record<string, string> = {
  arrow: ArrowRight,
  calendar: CalendarDays,
  chat: MessageCircle,
  check: Check,
  clock: Clock,
  close: X,
  dumbbell: Dumbbell,
  footprints: Footprints,
  graduation: GraduationCap,
  heart: HeartPulse,
  help: CircleQuestionMark,
  home: House,
  infinity: InfinityIcon,
  menu: Menu,
  pin: MapPin,
  plus: Plus,
  refresh: RefreshCw,
  salad: Salad,
  send: Send,
  target: Target,
  users: Users,
};

/** Ícones Lucide em SVG inline. O tamanho e a cor vêm das classes do elemento. */
@Component({
  selector: 'app-icon',
  template: '',
  host: {
    class: 'inline-block shrink-0',
    'aria-hidden': 'true',
    '[innerHTML]': 'svg()',
  },
})
export class Icon {
  readonly name = input.required<string>();

  private readonly sanitizer = inject(DomSanitizer);

  // Seguro: o HTML vem só do mapa fixo acima, nunca de entrada do usuário.
  protected readonly svg = computed(() =>
    this.sanitizer.bypassSecurityTrustHtml(ICONS[this.name()] ?? ''),
  );
}
