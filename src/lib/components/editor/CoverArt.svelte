<script lang="ts">
    /**
     * CoverArt — Cover art display and editor.
     * Shows the current cover art image and allows replacement.
     * Full-resolution image from TrackMetadata.coverArt.
     */

    interface Props {
        coverArt: Uint8Array | null;
        coverArtMime: string | null;
    }

    let { coverArt, coverArtMime }: Props = $props();
</script>

<!-- TODO: Implement cover art display, drop zone for replacement -->
<div>
    {#if coverArt && coverArtMime}
        <p>Cover art: {coverArt.length} bytes ({coverArtMime})</p>
    {:else}
        <p>No cover art</p>
    {/if}
</div>
