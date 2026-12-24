/**
 * @class FabMenu
 * @classdesc Botão flutuante de ação (FAB) com menu expansível.
 */
export class FabMenu {
  /**
   * @param {string} menuId   - ID do container do menu
   * @param {string} toggleId - ID do botão principal
   * @param {string} optionsId- ID do wrapper das opções
   */
  constructor(menuId, toggleId, optionsId) {
    this._menu    = document.getElementById(menuId);
    this._toggle  = document.getElementById(toggleId);
    this._options = document.getElementById(optionsId);
    this._isOpen  = false;
  }

  /** Ativa os eventos do menu */
  init() {
    if (!this._toggle) return;
    this._setOpen(false);
    this._bindToggle();
    this._bindOptions();
    this._bindOutsideClick();
    this._bindEscape();
  }

  // ── Privado ───────────────────────────────────────────────────────

  /** Abre/fecha o menu ao clicar no botão principal */
  _bindToggle() {
    this._toggle.addEventListener('click', () => this._setOpen(!this._isOpen));
  }

  /** Fecha o menu ao clicar em qualquer opção */
  _bindOptions() {
    document.querySelectorAll('.fab-option').forEach(btn => {
      btn.addEventListener('click', () => this._setOpen(false));
    });
  }

  /** Fecha o menu ao clicar fora dele */
  _bindOutsideClick() {
    document.addEventListener('click', e => {
      if (this._isOpen && !this._menu.contains(e.target)) {
        this._setOpen(false);
      }
    });
  }

  /** Esc fecha o menu e devolve o foco ao botão principal; sair dele com o Tab também fecha */
  _bindEscape() {
    this._menu.addEventListener('keydown', e => {
      if (e.key !== 'Escape' || !this._isOpen) return;
      this._setOpen(false);
      this._toggle.focus();
    });
    this._menu.addEventListener('focusout', e => {
      if (this._isOpen && e.relatedTarget && !this._menu.contains(e.relatedTarget)) {
        this._setOpen(false);
      }
    });
  }

  /**
   * Fechadas, as opções ficam `inert`: saem do Tab e dos leitores de tela.
   * @param {boolean} isOpen
   */
  _setOpen(isOpen) {
    this._isOpen = isOpen;
    this._menu.classList.toggle('open', isOpen);
    this._toggle.setAttribute('aria-expanded', isOpen);
    if (this._options) this._options.inert = !isOpen;
  }
}
