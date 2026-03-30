# Storybook #33713 theme context issue reproduction

Simple reproduction repo for this github ticket: https://github.com/storybookjs/storybook/issues/33713#issuecomment-3879496724

Created using this guide - https://storybook.js.org/docs/get-started/frameworks/react-vite

## Install

```sh
yarn
```

## Build Storybook

```sh
yarn run build-storybook
```

## Start the server

```sh
yarn run serve
```

## How to reproduce

After running the build and starting the server, open the Storybook UI and there will be two demos, one with the error and one with the workaround fix.
Expected error:

```
TypeError: Cannot read properties of undefined (reading 'fonts')
```

![Error Screen](assets/error_screen.png)
