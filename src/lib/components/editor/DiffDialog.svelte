<script lang="ts">
    /**
     * DiffDialog — Side-by-side comparison of original vs. draft metadata.
     * Shown before saving, allows user to confirm or cancel the write.
     */
    import type { MetadataChange } from "$lib/types";

    interface Props {
        changes: MetadataChange[];
        onConfirm: () => void;
        onCancel: () => void;
    }

    let { changes, onConfirm, onCancel }: Props = $props();
</script>

<!-- TODO: Implement with shadcn Dialog, diff table -->
<div>
    <p>{changes.length} field(s) changed</p>
    <button onclick={onConfirm}>Confirm</button>
    <button onclick={onCancel}>Cancel</button>
</div>
