import type { ComponentPropsWithoutRef } from "react";

type DisabledLinkProps = ComponentPropsWithoutRef<"a">;

export function DisabledLink({ href: _href, ...props }: DisabledLinkProps) {
  return <a {...props} role="link" aria-disabled="true" />;
}
