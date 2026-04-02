import { Component, Element, Event, EventEmitter, Host, h, Prop, State } from '@stencil/core'

@Component({
  tag: 'xy-select',
  styleUrl: 'xy-select.scss'
})
export class XySelect {
  @Element() el!: HTMLElement

  @Prop() activeValue: any = null
  @Prop() disabled: boolean = false
  @Prop() attrs: any = {}
  @Prop() groupField: string = 'group'
  @Prop() groupLabel: string = 'label'

  @State() isDropdownShow = false
  private itemData: any = null

  @Event() editorCommand!: EventEmitter<any>

  private isGrouped(options: any[]) {
    return options.some(item => item?.[this.groupField])
  }

  private handleSelect = (item: any) => {
    this.itemData = item

    if (this.attrs.command) {
      this.attrs.command(item.value)
      this.editorCommand.emit(item.value)
    }
  }

  private renderItem = (item: any) => {
    return (
      <div
        class={{
          'xy-select-item': true,
          [item.class || '']: true,
          'is-active': this.activeValue === item.value || item.isActive || false,
          'is-disabled': item.disabled
        }}
        onClick={() => !item.disabled && this.handleSelect(item)}
        key={item.value}
      >
        {String(item.label || '').includes('Icon') ? (
          <xy-icon name={item.label} style={{ pointerEvents: 'none' }} />
        ) : (
          <span style={{ pointerEvents: 'none' }}>{item.label}</span>
        )}

        {item.component && (
          <div class="arrow-right">
            <xy-icon name="DownIcon" style={{ transform: 'rotate(-90deg)', pointerEvents: 'none' }} />
          </div>
        )}
      </div>
    )
  }

  render() {
    const { options = [] } = this.attrs

    return (
      <Host class="xy-select">
        {this.isGrouped(options)
          ? options.map((group: any) => (
              <div class="select-group">
                {group[this.groupField] && <div class="group-title">{group[this.groupLabel] || 'Group'}</div>}
                <div class="group-items">{(group.items || []).map((item: any) => this.renderItem(item))}</div>
              </div>
            ))
          : options.map((item: any) => this.renderItem(item))}
        <div class="dropdown-content">{this.itemData && this.itemData.component}</div>
      </Host>
    )
  }
}
