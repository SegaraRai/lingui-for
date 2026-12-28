<script lang="ts">
  import { style } from "stillwind/svelte";
  import { ph, t, Trans } from "lingui-for-svelte/macro";

  const syntaxOwner = "Svelte syntax";
  /* lingui-set context="e2e-svelte-directive" comment="Svelte E2E directive" idPrefix="e2e." */
  const directiveMessage = t.eager({
    id: "svelte-directive",
    message: "Svelte E2E directive from script.",
  });
  const namedPlaceholder = t.eager`Svelte syntax owner: ${ph({ ownerName: syntaxOwner })}.`;
  /* lingui-reset */

  let syntaxState = $state({
    query: "",
    mode: "idle" as "idle" | "active",
    revision: 1,
    items: ["placeholder", "snippet", "keyed block"],
  });

  function toggleMode(): void {
    syntaxState.mode = syntaxState.mode === "idle" ? "active" : "idle";
  }

  function bumpRevision(): void {
    syntaxState.revision += 1;
  }

  // lingui-set context="e2e-cross-block" comment="Svelte E2E directive crossing script" idPrefix="e2e."
</script>

<Trans id="svelte-cross-block">
  Svelte directive inherited across the script boundary.
</Trans>
<!-- lingui-reset -->

{#snippet syntaxChip(text: string)}
  <span {...style("badge badge-outline flex-none")} title={$t`Snippet badge`}>
    {$t`Snippet item: ${text}`}
  </span>
{/snippet}

<section {...style("card bg-base-100 border border-base-300 shadow-lg")}>
  <div {...style("card-body gap-5")}>
    <p
      {...style(
        "text-sm text-primary font-semibold tracking-[0.3em] uppercase",
      )}
    >
      {$t`Syntax`}
    </p>
    <h1 {...style("font-black text-4xl md:text-5xl")}>
      {$t`$t across Svelte syntax positions`}
    </h1>
    <p {...style("text-base-content/80")}>
      {$t`This route exercises @const, attributes, snippets, keyed blocks, and other expression sites in Svelte.`}
    </p>
    <p>{directiveMessage}</p>
    <p>{namedPlaceholder}</p>
    <Trans>
      Svelte named component placeholder:
      {ph({
        ownerName: syntaxOwner,
      })}.
    </Trans>

    <div {...style("grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto]")}>
      <label {...style("gap-2")}>
        <span {...style("font-semibold")}>{$t`Search examples`}</span>
        <input
          bind:value={syntaxState.query}
          {...style("input")}
          placeholder={$t`Type to filter syntax examples`}
          title={$t`This placeholder comes from $t inside an attribute`}
          aria-label={$t`Filter playground syntax examples`}
        />
      </label>

      <div {...style("flex flex-wrap items-end gap-3")}>
        <button
          {...style("btn btn-outline btn-primary")}
          onclick={toggleMode}
          title={$t`Toggle the status branch`}
          type="button"
        >
          {$t`Toggle mode`}
        </button>
        <button
          {...style("btn btn-secondary")}
          onclick={bumpRevision}
          title={$t`Force a keyed subtree refresh`}
          type="button"
        >
          {$t`Bump revision`}
        </button>
      </div>
    </div>

    {#if true}
      {@const statusSummary =
        syntaxState.mode === "idle"
          ? $t`Status summary: idle`
          : $t`Status summary: active`}

      <div {...style("space-y-3 text-lg")}>
        <p>{statusSummary}</p>

        {#if syntaxState.mode === "idle"}
          <p>{$t`The syntax playground is idle.`}</p>
        {:else}
          <p>{$t`The syntax playground is active.`}</p>
        {/if}

        {#if syntaxState.query}
          <p>{$t`Filter text: ${syntaxState.query}`}</p>
        {:else}
          <p>{$t`Filter text: (empty)`}</p>
        {/if}
      </div>
    {/if}

    <div {...style("space-y-3")}>
      {#each syntaxState.items as item, index (item)}
        {#if !syntaxState.query || item.includes(syntaxState.query)}
          {@const rowSummary = $t`Row ${index + 1}: ${item}`}
          <div
            {...style(
              "rounded-box flex px-4 py-3 flex-wrap items-center justify-between gap-3 bg-base-200/50 border border-base-300",
            )}
            title={rowSummary}
            aria-label={rowSummary}
          >
            <span {...style("font-medium")}>{rowSummary}</span>
            {@render syntaxChip(item)}
          </div>
        {/if}
      {/each}
    </div>

    {#key syntaxState.revision}
      <div {...style("alert alert-info")} aria-label={$t`Keyed block example`}>
        <span>{$t`Keyed subtree revision ${syntaxState.revision}`}</span>
      </div>
    {/key}
  </div>
</section>
