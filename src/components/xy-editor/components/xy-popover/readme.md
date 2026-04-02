# xy-popover



<!-- Auto Generated Below -->


## Properties

| Property    | Attribute   | Description | Type                                                                                                                                                                 | Default    |
| ----------- | ----------- | ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| `content`   | `content`   |             | `string`                                                                                                                                                             | `''`       |
| `placement` | `placement` |             | `"bottom" \| "bottom-end" \| "bottom-start" \| "left" \| "left-end" \| "left-start" \| "right" \| "right-end" \| "right-start" \| "top" \| "top-end" \| "top-start"` | `'bottom'` |
| `trigger`   | `trigger`   |             | `"click" \| "hover"`                                                                                                                                                 | `'click'`  |


## Methods

### `toggleOpen() => Promise<void>`

切换弹出层的显示状态

#### Returns

Type: `Promise<void>`




## Dependencies

### Used by

 - [xy-button-menu](../xy-button-menu)

### Graph
```mermaid
graph TD;
  xy-button-menu --> xy-popover
  style xy-popover fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
