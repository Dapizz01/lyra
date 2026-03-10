<script lang="ts">
    /**
     * MetadataForm — Form fields for editing a track's metadata.
     * Reads from and writes to the draft copy in editor state.
     */
    import type { TrackDraft } from "$lib/types";

    interface Props {
        draft: TrackDraft;
    }

    let { draft }: Props = $props();
</script>

<!-- TODO: Implement with shadcn Input, Label, Textarea fields -->
<form>
    <p>Editing: {draft.virtualPath}</p>
</form>
