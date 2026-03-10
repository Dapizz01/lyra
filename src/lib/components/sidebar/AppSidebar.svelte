<script lang="ts">
    /**
     * AppSidebar — Persistent directory navigator.
     * Renders the virtual file tree using TreeNode components.
     * Supports keyboard shortcut toggle (⌘+B) and collapse to icon-only mode.
     */
    import { getRoots } from "$lib/state/fileSystem.svelte";
    import TreeNode from "./TreeNode.svelte";
</script>

<!-- TODO: Implement with shadcn Sidebar component -->
<aside>
    {#each getRoots() as root}
        <TreeNode node={root} depth={0} />
    {/each}
</aside>
