# Terminal ANSI Palette Enhancer

English | [简体中文](README_CN.md)

Change only the eight standard ANSI colors and their eight bright variants in all terminal panes. The default text, background, cursor and selection keep their current colors. Electerm’s interface and saved themes stay unchanged.

## Install

Use an Electerm build that supports `electerm.onThemeApply`. Open **Settings → Widgets → Import** and paste this repository name.

```text
electerm/electerm-widget-terminal-ansi-palette
```

You can also select a local clone with **Import folder**. The widget starts on first import with **Start with Electerm** enabled.

## Choose a palette

- **Palette** defaults to **Vivid**. Choose **Muted** for less saturated output.
- **Background matching** defaults to **Automatic**. It uses the current terminal background’s relative luminance and updates when you change themes. For a fixed palette, choose **For dark backgrounds** or **For light backgrounds**.

Preview both rows in Bash or Zsh. The first row uses standard colors, the second uses bright colors.

```sh
for base in 30 90; do
  for i in 0 1 2 3 4 5 6 7; do
    printf '\033[%sm %s \033[0m' "$((base + i))" "$((base + i))"
  done
  printf '\n'
done
```

Colors 16–255 and explicit RGB colors are unchanged. If you use another terminal theme widget, start this widget last so it can match that background and replace its ANSI colors.

## Change settings or stop

1. Under **Settings → Widgets → Running instances**, stop **Terminal ANSI Palette Enhancer**.
2. Select **Terminal ANSI Palette Enhancer** in the widget list and adjust the settings.
3. Click **Start**. Electerm remembers your choices.

Stopping the widget restores the underlying colors immediately. To keep it off after restarting Electerm, disable auto-run under **Running instances** before stopping it.

## Development

[theme.js](theme.js) runs in Electerm’s widget worker and returns only terminal colors. Run `npm test` with Node.js 24 to check the manifest, translations and theme behavior. No dependencies are required.
