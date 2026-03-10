<script lang="ts">
    /**
     * MetadataSheet — Sheet overlay for the metadata editor.
     * Slides in from the right when a track is selected.
     * Contains MetadataForm and save/discard actions.
     */
    import { isSheetOpen, getDrafts } from "$lib/state/editor.svelte";
    import MetadataForm from "./MetadataForm.svelte";
</script>

<!-- TODO: Implement with shadcn Sheet, footer with Save/Discard buttons -->
{#if isSheetOpen()}
    <aside>
        {#each [...getDrafts().entries()] as [path, draft]}
            <MetadataForm {draft} />
        {/each}
    </aside>
{/if}
