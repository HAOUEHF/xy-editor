import { Component, Prop, Host, h, Event, EventEmitter, Element } from '@stencil/core'

@Component({
  tag: 'xy-dropdown-item',
  styleUrl: 'xy-dropdown-item.scss'
})
export class XyDropdownItem {
  @Element() el!: HTMLElement
  @Prop() disabled: boolean = false
  @Prop() icon: string = ''
  @Prop() data: any = {}
  @Event()
  dropdownItemClick!: EventEmitter<any>
  handleClick = (event: MouseEvent) => {
    event.stopPropagation()
    if (this.disabled) return

    this.dropdownItemClick.emit(this.data)
  }
  render() {
    return (
      <Host class={{ 'xy-dropdown-item': true, 'is-disabled': this.disabled }} onClick={this.handleClick}>
        {this.icon && (
          <div style={{ display: 'inline-block' }}>
            <xy-icon name={this.icon}></xy-icon>
          </div>
        )}
        <slot></slot>
      </Host>
    )
  }
}
