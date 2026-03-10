<script lang="ts">
    /**
     * TrackList — Flat list of files in the current directory.
     * Each row has a checkbox for multi-select.
     * Reads from selection state and renders TrackRow components.
     */
    import { getCurrentDirectory } from "$lib/state/selection.svelte";
    import TrackRow from "./TrackRow.svelte";
</script>

<!-- TODO: Implement with virtualized list, checkboxes, and TrackSummary data -->
<div>
    {#if getCurrentDirectory()}
        <p>Track list for: {getCurrentDirectory()}</p>
    {:else}
        <p>Select a directory to view tracks.</p>
    {/if}
</div>
