const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const vm = require('node:vm')
const pkg = require('../package.json')
const widget = pkg.electerm
const fields = Object.fromEntries(widget.configs.map(field => [field.name, field]))
const defaults = Object.fromEntries(widget.assets.settings.map(name => [name, fields[name].default]))
const ansi = [
  'black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white',
  'brightBlack', 'brightRed', 'brightGreen', 'brightYellow',
  'brightBlue', 'brightMagenta', 'brightCyan', 'brightWhite'
]

test('manifest enables a single auto-starting client widget with localized settings', () => {
  assert.equal(pkg.name, 'electerm-widget-' + widget.id)
  assert.equal(widget.version, pkg.version)
  assert.ok(pkg.tags.includes('theme'))
  assert.equal(widget.type, 'instance')
  assert.equal(widget.singleInstance, true)
  assert.equal(widget.persist, true)
  assert.equal(widget.autoRun, true)
  assert.equal(fields.autoRun.type, 'boolean')
  assert.equal(fields.autoRun.default, true)
  assert.deepEqual(widget.assets.settings, Object.keys(fields).filter(key => key !== 'autoRun'))
  assert.match(widget.name, /[a-z]/i)
  assert.match(widget.description, /[a-z]/i)
  const cn = widget.i18n.zh_cn
  const han = /\p{Script=Han}/u
  assert.match(cn.name, han)
  assert.match(cn.description, han)
  for (const field of widget.configs) {
    const translated = cn.configs[field.name]
    assert.match(field.label, /[a-z]/i)
    assert.match(field.description, /[a-z]/i)
    assert.match(translated.label, han)
    assert.match(translated.description, han)
    if (field.type === 'select') {
      assert.ok(field.choices.some(choice => choice.value === field.default))
      for (const choice of field.choices) {
        assert.match(choice.label, /[a-z]/i)
        assert.match(translated.choices[choice.value], han)
      }
    }
  }
})

const source = fs.readFileSync(path.join(__dirname, '..', widget.assets.js[0]), 'utf8')

function apply (overrides = {}, background = '#121214') {
  const hooks = []
  vm.runInNewContext(source, { electerm: { onThemeApply: fn => hooks.push(fn) } })
  assert.equal(hooks.length, 1)
  const patch = hooks[0]({
    settings: Object.freeze({ ...defaults, ...overrides }),
    themeConfig: Object.freeze({ background, foreground: '#aaa' }),
    uiThemeConfig: Object.freeze({ main: '#222' })
  })
  assert.deepEqual(Object.keys(patch), ['themeConfig'])
  const colors = patch.themeConfig
  assert.deepEqual(Object.keys(colors).sort(), [...ansi].sort())
  for (const value of Object.values(colors)) assert.match(value, /^#[0-9a-f]{6}$/i)
  return structuredClone(colors)
}

test('auto picks the appropriate 16-color palette for each incoming background', () => {
  assert.equal(apply().red, '#ff646e')
  for (const style of ['vivid', 'muted']) {
    const dark = apply({ style }, '#000')
    const light = apply({ style }, '#FFF')
    assert.deepEqual(apply({ style }, '#182032'), dark)
    assert.deepEqual(apply({ style }, '#faf7ea'), light)
    assert.deepEqual(apply({ style }, '#0f0'), light)
    assert.deepEqual(apply({ style }, '#00f'), dark)
    assert.notEqual(dark.red, light.red)
    for (const palette of [dark, light]) assert.equal(new Set(Object.values(palette)).size, 16)
  }
})

test('manual matching and muted colors override the automatic defaults', () => {
  assert.equal(apply({ backgroundMode: 'light' }, '#000').red, '#b3192d')
  assert.equal(apply({ backgroundMode: 'dark', style: 'muted' }, '#fff').red, '#e29390')
  assert.equal(apply({ style: 'muted' }, '#fff').brightRed, '#aa5051')
})
