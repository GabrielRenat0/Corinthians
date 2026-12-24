/** Elementos que podem receber foco pelo teclado (usado para prender o Tab no painel). */
const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * @class Panel
 * @classdesc Classe base abstrata para painéis laterais deslizantes.
 *
 * O painel funciona como um diálogo modal: fechado, fica `inert` (fora do Tab e
 * dos leitores de tela); aberto, recebe o foco, prende o Tab dentro dele e, ao
 * fechar, devolve o foco a quem o abriu.
 */
export class Panel {
  /**
   * @param {string} panelId   - ID do elemento <aside> no HTML
   * @param {string} fabId     - ID do botão que abre o painel
   * @param {string} closeId   - ID do botão de fechar (✕)
   * @param {string} overlayId - ID do overlay escuro de fundo
   * @param {string} [returnFocusId] - ID de onde o foco volta se o botão que abriu
   *   o painel não puder mais recebê-lo (ex.: a opção de um menu que já fechou)
   */
  constructor(panelId, fabId, closeId, overlayId, returnFocusId) {
    // Encapsulamento: elementos DOM são privados à instância
    this._panel   = document.getElementById(panelId);
    this._fab     = document.getElementById(fabId);
    this._close   = document.getElementById(closeId);
    this._overlay = document.getElementById(overlayId);
    this._returnFocusId = returnFocusId;
    this._opener  = null;

    if (!this._panel || !this._fab || !this._close) {
      console.warn(`Panel: elemento(s) não encontrados para panelId="${panelId}"`);
      return;
    }

    this._panel.inert = true;
    this._bindEvents();
  }

  // ── Métodos concretos (herdados pelas subclasses) ──────────────────

  /** Abre o painel */
  open() {
    if (!this._panel || this.isOpen) return;
    this._opener = document.activeElement;
    this._panel.inert = false;
    this._panel.classList.add('open');
    this._overlay?.classList.add('open');
    document.body.style.overflow = 'hidden';
    this._close.focus();
  }

  /** Fecha o painel */
  close() {
    if (!this._panel || !this.isOpen) return;
    this._panel.classList.remove('open');
    this._overlay?.classList.remove('open');
    this._panel.inert = true;
    document.body.style.overflow = '';
    this._restoreFocus();
  }

  /** Retorna se o painel está aberto */
  get isOpen() {
    return this._panel?.classList.contains('open') ?? false;
  }

  // ── Método abstrato (deve ser sobrescrito pela subclasse) ──────────

  /**
   * Renderiza o conteúdo interno do painel.
   * @abstract
   */
  render() {
    throw new Error(`Panel.render() deve ser implementado pela subclasse "${this.constructor.name}"`);
  }

  // ── Privado ───────────────────────────────────────────────────────

  _bindEvents() {
    this._fab.addEventListener('click',   () => this.open());
    this._close.addEventListener('click', () => this.close());
    this._overlay?.addEventListener('click', () => this.close());
    this._panel.addEventListener('keydown', event => this._trapTab(event));
  }

  /** Mantém o Tab circulando dentro do painel enquanto ele está aberto */
  _trapTab(event) {
    if (event.key !== 'Tab') return;
    const items = [...this._panel.querySelectorAll(FOCUSABLE)].filter(el => el.offsetParent !== null);
    if (items.length === 0) return;

    const first = items[0];
    const last  = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  /** Devolve o foco a quem abriu o painel (ou ao elemento de reserva) */
  _restoreFocus() {
    const opener = this._opener;
    this._opener = null;
    const usable = opener instanceof HTMLElement && opener.isConnected && !opener.closest('[inert]');
    const target = usable ? opener : document.getElementById(this._returnFocusId);
    target?.focus();
  }
}
