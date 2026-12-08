# Examples

Runnable metatell plugin examples grouped by plugin type. For starter projects,
see the [plugin templates](../templates/README.md).

## CustomExitScreen

Replace the screen shown when a participant leaves a room or cannot enter.

| Example | What it shows |
| --- | --- |
| [dark-portal-exit-screen](./dark-portal-exit-screen/README.md) | A dark portal-themed exit screen with Japanese messages for each exit reason. |

## CustomOverlay

Add an overlay to the room interface.

| Example | What it shows |
| --- | --- |
| [password-collection-modal](./password-collection-modal/README.md) | A password collection flow using a modal overlay. |
| [external-api-auth](./external-api-auth/README.md) | An overlay that calls an external API with a plugin API token, plus a sample backend that verifies the token. |

## Origins and license

`password-collection-modal` and `external-api-auth` were migrated from
[`urth-inc/metatell-official-plugins`](https://github.com/urth-inc/metatell-official-plugins)
at commit
[`33474cab`](https://github.com/urth-inc/metatell-official-plugins/commit/33474cab599ad4bb5ab3cb3598b5798793664c25).

The examples are available under the [MIT License](../../LICENSE).
