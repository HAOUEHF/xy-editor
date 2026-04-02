# xy-editor



<!-- Auto Generated Below -->


## Properties

| Property      | Attribute     | Description | Type       | Default                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------------- | ------------- | ----------- | ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `bubbleBar`   | --            |             | `string[]` | `['bold', 'italic']`                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `content`     | `content`     |             | `string`   | `''`                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `excludeBar`  | --            |             | `string[]` | `['fontFamily']`                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `extensions`  | --            |             | `any[]`    | `[]`                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `language`    | `language`    |             | `string`   | `'en'`                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `menuBar`     | --            |             | `string[]` | `[     'bold',     'italic',     'strike',     'underline',     'subscript',     'superscript',     'link',     '\|',     // 'heading',     // 'fontFamily',     // '\|',     'highlight',     'fontColor',     '\|',     'blockquote',     'code',     'codeBlock',     '\|',     'textAlign',     'lineHeight',     'hardBreak',     'horizontalRule',     'orderedList',     'bulletList',     'taskList',     '\|',     'table',     'image',     'fullScreen'   ]` |
| `placeholder` | `placeholder` |             | `string`   | `'请输入内容'`                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `theme`       | `theme`       |             | `string`   | `'light'`                                                                                                                                                                                                                                                                                                                                                                                                                                                               |


## Dependencies

### Depends on

- [xy-menu-bar](./components/xy-menu-bar)

### Graph
```mermaid
graph TD;
  xy-editor --> xy-menu-bar
  xy-menu-bar --> xy-drop-link
  xy-menu-bar --> xy-color-picker
  xy-menu-bar --> xy-select
  xy-menu-bar --> xy-button-menu
  xy-drop-link --> xy-icon
  xy-color-picker --> xy-icon
  xy-select --> xy-icon
  xy-button-menu --> xy-icon
  xy-button-menu --> xy-popover
  style xy-editor fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
