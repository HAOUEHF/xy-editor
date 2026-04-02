# xy-color-picker



<!-- Auto Generated Below -->


## Properties

| Property       | Attribute | Description | Type               | Default                                                                                                                                                                                                                                                                                                                                                                         |
| -------------- | --------- | ----------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `attrs`        | `attrs`   |             | `any`              | `{}`                                                                                                                                                                                                                                                                                                                                                                            |
| `color`        | `color`   |             | `Object \| string` | `{     r: 255,     g: 255,     b: 255,     a: 1   }`                                                                                                                                                                                                                                                                                                                            |
| `presetColors` | --        |             | `string[]`         | `[     '#ff4500',     '#ff8c00',     '#1e90ff',     '#000000', // 黑色     '#808080', // 灰色     '#dedede', // 白色     '#ffe4e1', // 浅粉色     '#d3ffce', // 浅绿色     '#add8e6', // 浅蓝色     '#f08080', // 浅珊瑚色     '#e6e6fa', // 浅紫色     '#fafad2', // 浅金黄色     '#ffe4b5', // 浅鹿皮色     '#f0e68c', // 卡其色     '#e0ffff', // 浅青色     '#faf0e6', // 亚麻色     '#ebf7ff',     '#40507E'   ]` |


## Events

| Event         | Description | Type                                                           |
| ------------- | ----------- | -------------------------------------------------------------- |
| `colorChange` |             | `CustomEvent<{ r: number; g: number; b: number; a: number; }>` |


## Dependencies

### Used by

 - [xy-menu-bar](../xy-menu-bar)

### Depends on

- [xy-icon](../xy-icon)

### Graph
```mermaid
graph TD;
  xy-color-picker --> xy-icon
  xy-menu-bar --> xy-color-picker
  style xy-color-picker fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
