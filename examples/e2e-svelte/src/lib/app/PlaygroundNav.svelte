<script lang="ts">
  import { style } from "stillwind/svelte";
  import { t } from "lingui-for-svelte/macro";

  import { page } from "$app/state";

  function current(href: string): "page" | undefined {
    return page.url.pathname === href ? "page" : undefined;
  }
</script>

<nav
  {...style("tabs flex w-full p-2 flex-wrap gap-2 bg-base-200/70")}
  aria-label={$t`Playground sections`}
>
  <a href="/playground" {...style("tab")} aria-current={current("/playground")}>
    {$t`Overview`}
  </a>
  <a
    href="/playground/basic"
    {...style("tab")}
    aria-current={current("/playground/basic")}
  >
    {$t`Basic`}
  </a>
  <a
    href="/playground/reactive"
    {...style("tab")}
    aria-current={current("/playground/reactive")}
  >
    {$t`Reactive`}
  </a>
  <a
    href="/playground/reactivity"
    {...style("tab")}
    aria-current={current("/playground/reactivity")}
  >
    {$t`Reactivity`}
  </a>
  <a
    href="/playground/syntax"
    {...style("tab")}
    aria-current={current("/playground/syntax")}
  >
    {$t`Syntax`}
  </a>
  <a
    href="/playground/rich-text"
    {...style("tab")}
    aria-current={current("/playground/rich-text")}
  >
    {$t`Rich text`}
  </a>
  <a
    href="/playground/components"
    {...style("tab")}
    aria-current={current("/playground/components")}
  >
    {$t`Components`}
  </a>
  <a
    href="/playground/ids"
    {...style("tab")}
    aria-current={current("/playground/ids")}
  >
    {$t`Explicit ids`}
  </a>
  <a
    href="/playground/init-preloaded"
    {...style("tab")}
    aria-current={current("/playground/init-preloaded")}
  >
    {$t`Init: Preloaded`}
  </a>
  <a
    href="/playground/init-lazy"
    {...style("tab")}
    aria-current={current("/playground/init-lazy")}
  >
    {$t`Init: Lazy`}
  </a>
  <a
    href="/playground/init-isolated"
    {...style("tab")}
    aria-current={current("/playground/init-isolated")}
  >
    {$t`Init: Isolated`}
  </a>
</nav>
