# xy-menu-bar



<!-- Auto Generated Below -->


## Properties

| Property  | Attribute | Description | Type                    | Default     |
| --------- | --------- | ----------- | ----------------------- | ----------- |
| `editor`  | --        |             | `Editor \| null`        | `null`      |
| `menuBar` | --        |             | `string[] \| undefined` | `undefined` |


## Dependencies

### Used by

 - [xy-editor](../..)

### Depends on

- [xy-drop-link](../xy-drop-link)
- [xy-color-picker](../xy-color-picker)
- [xy-select](../xy-select)
- [xy-button-menu](../xy-button-menu)

### Graph
```mermaid
graph TD;
  xy-menu-bar --> xy-drop-link
  xy-menu-bar --> xy-color-picker
  xy-menu-bar --> xy-select
  xy-menu-bar --> xy-button-menu
  xy-drop-link --> xy-icon
  xy-color-picker --> xy-icon
  xy-select --> xy-icon
  xy-button-menu --> xy-icon
  xy-button-menu --> xy-popover
  xy-editor --> xy-menu-bar
  style xy-menu-bar fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
