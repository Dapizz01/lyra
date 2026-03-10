<script lang="ts">
    /**
     * TrackRow — Single row in the track list.
     * Displays title, artist, album from TrackSummary.
     * Checkbox for multi-select, click to open editor.
     */
    import type { TrackSummary } from "$lib/types";

    interface Props {
        summary: TrackSummary;
    }

    let { summary }: Props = $props();
</script>

<!-- TODO: Implement with Checkbox, thumbnail, click handler -->
<div>
    {summary.title || summary.virtualPath}
</div>
