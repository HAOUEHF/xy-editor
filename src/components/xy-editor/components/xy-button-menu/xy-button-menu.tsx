import { Component, Prop, h, Host, Element, Event, EventEmitter } from '@stencil/core'
import type { XYMenuBarItem } from '@/types/XYButtonMenu'
import { useTooltip } from '@/hooks'
import { Editor } from '@tiptap/core'

export interface IMenuItemProps {
  props: Partial<XYMenuBarItem>
  component?: any
  editor: Editor
  extensionName: string
}

@Component({
  tag: 'xy-button-menu',
  styleUrl: 'xy-button-menu.scss'
})
export class XYButtonMenu {
  @Prop() menuData: IMenuItemProps = {
    props: {},
    component: '',
    editor: {} as Editor,
    extensionName: ''
  }

  @Element() el!: HTMLElement

  @Event()
  handleCommand!: EventEmitter<any>

  private handleButtonClick = () => {
    if (this.menuData.props?.disabled || this.menuData.props?.isDropdown) {
      return
    }

    this.menuData.props?.command?.()
    this.handleCommand.emit()
  }

  componentDidLoad() {
    const rootNode = this.el.getRootNode()
    const host = rootNode instanceof ShadowRoot ? (rootNode.host as HTMLElement) : this.el.closest('xy-editor')
    const theme = host?.getAttribute('theme') || 'light'
    const tooltipTarget = this.el.querySelector('[data-role="menu-trigger"]') as HTMLElement

    useTooltip({
      el: tooltipTarget || this.el,
      props: { theme }
    })
  }

  private renderMenuTrigger() {
    const { props } = this.menuData
    const isDropdown = props?.isDropdown ?? false
    const disabled = props?.disabled ?? false

    return (
      <div
        class={{
          'xy-button-menu': true,
          'xy-button-menu--active': props?.isActive ?? false,
          'xy-button-menu--disabled': disabled
        }}
        data-role="menu-trigger"
        data-name={props?.name ?? ''}
        data-shortcutKeys={props?.shortcutKeys ?? ''}
      >
        {props?.icon ? <xy-icon name={props.icon}></xy-icon> : null}
        {isDropdown && <xy-icon name="DownIcon" width={10} height={10}></xy-icon>}
      </div>
    )
  }

  render() {
    const { props, component, extensionName } = this.menuData
    const isDropdown = props?.isDropdown ?? false

    if (isDropdown && component) {
      return (
        <Host>
          <xy-popover trigger="click" placement="bottom-start">
            <div slot="trigger">{this.renderMenuTrigger()}</div>
            {h(component['$tag$'], { attrs: { ...props }, name: extensionName })}
          </xy-popover>
        </Host>
      )
    }

    return <Host onClick={this.handleButtonClick}>{this.renderMenuTrigger()}</Host>
  }
}
