<script lang="ts">
    /**
     * TreeNode — Single node in the directory tree.
     * Renders a directory (expandable) or file entry.
     * Directories lazy-load children on first expansion.
     */
    import type { FsNode } from "$lib/types";

    interface Props {
        node: FsNode;
        depth: number;
    }

    let { node, depth }: Props = $props();
</script>

<!-- TODO: Implement expand/collapse, click-to-navigate, Lucide icons -->
<div style:padding-left="{depth * 16}px">
    {#if node.kind === "dir"}
        <button>📁 {node.name}</button>
    {:else}
        <button>🎵 {node.name}</button>
    {/if}
</div>
