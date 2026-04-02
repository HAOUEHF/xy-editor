import { Component, Host, h, Prop, State, Element, Watch } from '@stencil/core'
import { $t } from '@/i18n'
import type { XYMenuBarItem } from '@/types/XYButtonMenu'

@Component({
  tag: 'xy-drop-link',
  styleUrl: 'xy-drop-link.scss'
})
export class XyDropLink {
  @Element() el!: HTMLElement

  @Prop() attrs:
    | (XYMenuBarItem & {
        href: string
        target: string
        rel: string
      })
    | null = null

  @State() href: string = ''
  @State() openInNewTab: boolean = true

  private linkInput: HTMLInputElement | null = null

  componentWillLoad() {
    this.syncByAttrs()
  }

  @Watch('attrs')
  onAttrsChange() {
    this.syncByAttrs()
  }

  private syncByAttrs() {
    if (!this.attrs) return

    this.href = this.attrs.href || ''
    this.openInNewTab = (this.attrs.target || '_blank') === '_blank'

    if (this.linkInput) {
      this.linkInput.value = this.href
    }
  }

  private handleSwitchClick = () => {
    this.openInNewTab = !this.openInNewTab
  }

  private handleConfirm = () => {
    const value = this.linkInput?.value?.trim()
    if (!value || !this.attrs?.command) return

    this.attrs.command({
      href: value,
      target: this.openInNewTab ? '_blank' : null,
      rel: this.openInNewTab ? 'noopener noreferrer nofollow' : null
    })

    this.href = value
  }

  render() {
    return (
      <Host class="xy-drop-link">
        <div class="drop-content">
          <div class="input-view">
            <xy-icon name="LinkIcon"></xy-icon>
            <input
              id="linkEl"
              type="text"
              placeholder={$t('dropLink.placeholder')}
              value={this.href}
              ref={el => (this.linkInput = el!)}
            />
          </div>
          <div class="confirm" onClick={this.handleConfirm}>
            {$t('dropLink.confirm')}
          </div>
        </div>
        <div class="drop-switch">
          <label class="switch" htmlFor="switch">
            {$t('dropLink.switchTip')}
          </label>
          <button
            type="button"
            role="switch"
            class="switch"
            id="switch"
            aria-checked={this.openInNewTab ? 'true' : 'false'}
            onClick={this.handleSwitchClick}
          >
            <div class="switch-btn"></div>
          </button>
        </div>
      </Host>
    )
  }
}
