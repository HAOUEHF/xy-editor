# xy-select



<!-- Auto Generated Below -->


## Properties

| Property      | Attribute      | Description | Type      | Default   |
| ------------- | -------------- | ----------- | --------- | --------- |
| `activeValue` | `active-value` |             | `any`     | `null`    |
| `attrs`       | `attrs`        |             | `any`     | `{}`      |
| `disabled`    | `disabled`     |             | `boolean` | `false`   |
| `groupField`  | `group-field`  |             | `string`  | `'group'` |
| `groupLabel`  | `group-label`  |             | `string`  | `'label'` |


## Events

| Event           | Description | Type               |
| --------------- | ----------- | ------------------ |
| `editorCommand` |             | `CustomEvent<any>` |


## Dependencies

### Used by

 - [xy-menu-bar](../xy-menu-bar)

### Depends on

- [xy-icon](../xy-icon)

### Graph
```mermaid
graph TD;
  xy-select --> xy-icon
  xy-menu-bar --> xy-select
  style xy-select fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
