# Dark Portal Exit Screen

![Access denied for a signed-in metatell user, with room administrator guidance and a button to return to the home page](./images/preview.webp)

A metatell plugin built from the [CustomExitScreen template](../../templates/CustomExitScreen/README.md).
It displays a full-screen dark grid, portal artwork, and Japanese messages for all seven exit reasons.

## Preview

Requires Node.js 24 or later and pnpm 12.

```bash
pnpm install
pnpm dev
```

Open [localhost:3004](http://localhost:3004/) and use the exit reason selector.
For access restrictions, use the sign-in checkbox to preview both states. Clicking the primary button shows a confirmation below the preview.

## Messages and actions

Edit the Japanese messages in [exitPresentation.ts](./src/components/CustomExitScreen/exitPresentation.ts).
For access restrictions, the plugin uses the title, message, and button label provided by the host.
If the message is empty, the plugin directs users to the room administrator.
The primary button calls the host's `onPrimaryAction` callback.

## Build

```bash
pnpm build
```

Upload the resulting `dist/plugin.zip` to metatell. The Module Federation entry is `./CustomExitScreen`.
