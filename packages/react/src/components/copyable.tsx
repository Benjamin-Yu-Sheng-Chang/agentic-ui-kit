import { createContext, useContext, type ReactNode } from "react";
import { CopyButton } from "../primitives/copy-button";

// A URL, an absolute, home or dot-relative path (spaces allowed after the first segment), or a bare
// relative path with at least one slash and no spaces.
const PATH_OR_URL = /^(?:[a-z][a-z0-9+.-]*:\/\/\S+|~?\/[^\s/].*|\.{1,2}\/\S.*|[\w.@-]+(?:\/[\w.@+-]+)+\/?)$/i;

/** Whether inline code reads as a path or URL a reader would want to copy. */
export function isCopyablePath(text: string): boolean {
  return PATH_OR_URL.test(text.trim());
}

// IconButton's sizes are utilities; these override them so the button scales with the text around it.
const size = "chat-inline-copy size-[1.35em] [@media(pointer:coarse)]:size-[1.35em] [&_svg]:size-[0.85em]";

const InCopyable = createContext(false);

/** `children` followed by a small copy button for `text`, shown on hover (always on touch screens). */
export function Copyable({ text, children }: { text: string; children: ReactNode }) {
  if (useContext(InCopyable)) return children;
  return (
    <span data-chat-copyable>
      <InCopyable.Provider value={true}>{children}</InCopyable.Provider>
      <CopyButton text={text} className={size} />
    </span>
  );
}
