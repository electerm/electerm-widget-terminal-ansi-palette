/* global electerm */
const vividDark = {
  black: '#808c9c',
  red: '#ff646e',
  green: '#46da87',
  yellow: '#ffc14d',
  blue: '#58aaff',
  magenta: '#d787ff',
  cyan: '#3bd3dc',
  white: '#d4dce6',
  brightBlack: '#a5b2c4',
  brightRed: '#ff9499',
  brightGreen: '#86fbb1',
  brightYellow: '#ffe483',
  brightBlue: '#96caff',
  brightMagenta: '#eab3ff',
  brightCyan: '#78f5ff',
  brightWhite: '#ffffff'
}

const vividLight = {
  black: '#151d2e',
  red: '#b3192d',
  green: '#09632b',
  yellow: '#864600',
  blue: '#073fb2',
  magenta: '#821796',
  cyan: '#005761',
  white: '#505969',
  brightBlack: '#394354',
  brightRed: '#d3203d',
  brightGreen: '#007836',
  brightYellow: '#9c5700',
  brightBlue: '#005ae0',
  brightMagenta: '#9f29b8',
  brightCyan: '#00747e',
  brightWhite: '#636e81'
}

const mutedDark = {
  black: '#87929f',
  red: '#e29390',
  green: '#9ac89d',
  yellow: '#dec187',
  blue: '#8eb6dc',
  magenta: '#c5a1d8',
  cyan: '#82c3c6',
  white: '#cdd3dd',
  brightBlack: '#a4b0bf',
  brightRed: '#f3b2af',
  brightGreen: '#b7deb6',
  brightYellow: '#f3daa7',
  brightBlue: '#acd1f2',
  brightMagenta: '#e0c0eb',
  brightCyan: '#a5dfdf',
  brightWhite: '#ebf0f5'
}

const mutedLight = {
  black: '#252934',
  red: '#914044',
  green: '#355d40',
  yellow: '#754e21',
  blue: '#345486',
  magenta: '#72457b',
  cyan: '#285b60',
  white: '#4b5260',
  brightBlack: '#474e58',
  brightRed: '#aa5051',
  brightGreen: '#49704f',
  brightYellow: '#855e2e',
  brightBlue: '#446998',
  brightMagenta: '#85598e',
  brightCyan: '#3b6e72',
  brightWhite: '#606979'
}

function isLight (background = '#000') {
  const hex = background.length === 4
    ? background.slice(1).replace(/./g, '$&$&')
    : background.slice(1)
  const [r, g, b] = [0, 2, 4].map(i => {
    const value = parseInt(hex.slice(i, i + 2), 16) / 255
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
  })
  // Above this luminance, black text has more contrast than white.
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.179
}

electerm.onThemeApply(({ settings, themeConfig }) => {
  const { style, backgroundMode = 'auto' } = settings
  const light = backgroundMode === 'auto' ? isLight(themeConfig.background) : backgroundMode === 'light'
  if (style === 'muted') return { themeConfig: light ? mutedLight : mutedDark }
  return { themeConfig: light ? vividLight : vividDark }
})
