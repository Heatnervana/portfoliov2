// Lets a button anywhere on the page open the chat with the bot.
let open = null;

export const openBot = () => open?.();

export function onOpenBot(listener) {
  open = listener;
  return () => {
    open = null;
  };
}
