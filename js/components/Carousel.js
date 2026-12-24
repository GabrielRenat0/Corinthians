import { escapeHtml } from '../utils/html.js';
import { creditText } from '../utils/credits.js';

/** Intervalo da troca automática de slides, em ms. */
const AUTOPLAY_MS = 10000;

/**
 * @class Carousel
 * @classdesc Carrossel de grandes momentos com autoplay, swipe e teclado.
 *
 * A troca automática começa ligada, exceto com "reduzir movimento" no sistema;
 * para enquanto o mouse ou o foco estão no carrossel; e pode ser pausada no botão.
 */
export class Carousel {
  /**
   * @param {string} trackId  - ID da faixa de slides
   * @param {string} dotsId   - ID do container de dots
   * @param {string} prevId   - ID do botão "anterior"
   * @param {string} nextId   - ID do botão "próximo"
   * @param {string} wrapperId- ID do wrapper externo (para keydown)
   * @param {import('../../data/clubs/index.js').SlideEntry[]} items - Momentos exibidos
   * @param {string} [pauseId] - ID do botão que pausa/retoma a troca automática
   */
  constructor(trackId, dotsId, prevId, nextId, wrapperId, items = [], pauseId) {
    this._track    = document.getElementById(trackId);
    this._dotsEl   = document.getElementById(dotsId);
    this._prevBtn  = document.getElementById(prevId);
    this._nextBtn  = document.getElementById(nextId);
    this._wrapper  = document.getElementById(wrapperId);
    this._pauseBtn = pauseId ? document.getElementById(pauseId) : null;
    this._items    = items;

    this._current = 0;
    this._startX  = 0;
    this._timer   = null;
    this._slides  = [];
    this._dots    = [];

    // Estado da troca automática
    this._playing = false; // ligada pelo usuário (ou por padrão)
    this._hovered = false;
    this._focused = false;
  }

  /** Renderiza slides, ativa controles e inicia autoplay */
  init() {
    if (!this._track || this._items.length === 0) {
      // Sem momentos cadastrados: esconde o carrossel em vez de quebrar a página
      if (this._wrapper) this._wrapper.hidden = true;
      return;
    }

    this._render();
    this._bindControls();
    this._bindTouch();
    this._bindKeyboard();
    this._bindPauseTriggers();
    this._goTo(0);

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this._setPlaying(!reduceMotion && this._items.length > 1);
  }

  // ── Privado ───────────────────────────────────────────────────────

  /** Cria slides e dots no DOM */
  _render() {
    const total = this._items.length;

    this._items.forEach((item, i) => {
      // Slide
      const slide = document.createElement('div');
      slide.className = 'carousel__slide';
      slide.setAttribute('role', 'group');
      slide.setAttribute('aria-roledescription', 'slide');
      slide.setAttribute('aria-label', (i + 1) + ' de ' + total + ': ' + item.title);
      slide.inert = i !== 0;
      // Linha de crédito: o que a foto mostra, autor e licença
      const credit = item.credit
        ? '<p class="carousel__credit">' + (item.alt ? '<span class="carousel__credit-desc">' + escapeHtml(item.alt) + '. </span>' : '') + creditText(item.credit) + '</p>'
        : '';
      slide.innerHTML =
        '<div class="carousel__img-wrap">' +
          '<img src="' + escapeHtml(item.img) + '" alt="' + escapeHtml(item.alt || item.title) + '" loading="lazy" decoding="async" draggable="false"/>' +
          '<div class="carousel__overlay"></div>' +
        '</div>' +
        '<div class="carousel__caption">' +
          '<span class="carousel__year">'  + escapeHtml(item.year)    + '</span>' +
          '<h3 class="carousel__title">'   + escapeHtml(item.title)   + '</h3>' +
          '<p class="carousel__text">'     + escapeHtml(item.caption) + '</p>'  +
          credit +
        '</div>';
      this._track.appendChild(slide);
      this._slides.push(slide);

      // Dot
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'carousel__dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', 'Ir para o slide ' + (i + 1) + ': ' + item.title);
      dot.addEventListener('click', () => this._goTo(i));
      this._dotsEl?.appendChild(dot);
      this._dots.push(dot);
    });
  }

  /**
   * Navega para um slide específico
   * @param {number} index
   */
  _goTo(index) {
    const total = this._slides.length;
    if (total === 0) return;

    this._slides[this._current].classList.remove('active');
    this._slides[this._current].inert = true;
    this._dots[this._current].classList.remove('active');
    this._dots[this._current].removeAttribute('aria-current');

    this._current = (index + total) % total;

    this._slides[this._current].classList.add('active');
    this._slides[this._current].inert = false;
    this._dots[this._current].classList.add('active');
    this._dots[this._current].setAttribute('aria-current', 'true');

    this._track.style.transform = 'translateX(-' + (this._current * 100) + '%)';
    // Recomeça a contagem para o slide novo ficar o tempo inteiro na tela
    this._syncAutoplay(true);
  }

  _next() { this._goTo(this._current + 1); }
  _prev() { this._goTo(this._current - 1); }

  /** Registra eventos dos botões prev/next/pausa */
  _bindControls() {
    this._prevBtn?.addEventListener('click', () => this._prev());
    this._nextBtn?.addEventListener('click', () => this._next());
    this._pauseBtn?.addEventListener('click', () => {
      // Quem pede para retomar quer ver os slides andando, mesmo com o mouse ou o foco aqui
      if (!this._playing) this._hovered = this._focused = false;
      this._setPlaying(!this._playing);
    });
  }

  /** Swipe por toque (mobile) */
  _bindTouch() {
    this._track.addEventListener('touchstart', e => {
      this._startX = e.touches[0].clientX;
    }, { passive: true });

    this._track.addEventListener('touchend', e => {
      const diff = this._startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) diff > 0 ? this._next() : this._prev();
    });
  }

  /** Navegação por teclado (acessibilidade) */
  _bindKeyboard() {
    this._wrapper?.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') this._next();
      if (e.key === 'ArrowLeft')  this._prev();
    });
  }

  /** A troca automática para enquanto o mouse ou o foco estão no carrossel */
  _bindPauseTriggers() {
    if (!this._wrapper) return;
    this._wrapper.addEventListener('mouseenter', () => { this._hovered = true;  this._syncAutoplay(); });
    this._wrapper.addEventListener('mouseleave', () => { this._hovered = false; this._syncAutoplay(); });
    // Só o foco do teclado pausa (o clique do mouse também foca os botões)
    this._wrapper.addEventListener('focusin', e => {
      if (!e.target.matches(':focus-visible')) return;
      this._focused = true;
      this._syncAutoplay();
    });
    this._wrapper.addEventListener('focusout', e => {
      if (this._wrapper.contains(e.relatedTarget)) return;
      this._focused = false;
      this._syncAutoplay();
    });
  }

  /**
   * Liga ou desliga a troca automática (botão de pausa)
   * @param {boolean} playing
   */
  _setPlaying(playing) {
    this._playing = playing;
    if (this._pauseBtn) {
      this._pauseBtn.classList.toggle('is-paused', !playing);
      this._pauseBtn.setAttribute('aria-label', playing ? 'Pausar troca automática' : 'Retomar troca automática');
    }
    // Sem troca automática, o leitor de tela anuncia o slide novo
    this._track.setAttribute('aria-live', playing ? 'off' : 'polite');
    this._syncAutoplay(true);
  }

  /**
   * Mantém o timer de acordo com o estado: roda só se estiver ligado e
   * ninguém estiver com o mouse ou o foco no carrossel.
   * @param {boolean} [restart] - recomeça a contagem mesmo se já estiver rodando
   */
  _syncAutoplay(restart = false) {
    const shouldRun = this._playing && !this._hovered && !this._focused;
    if (!shouldRun || restart) {
      clearInterval(this._timer);
      this._timer = null;
    }
    if (shouldRun && !this._timer) {
      this._timer = setInterval(() => this._next(), AUTOPLAY_MS);
    }
  }
}
