<script lang="ts">
    /**
     * EmptyState — Placeholder shown when there is no content to display.
     * Used in the track list, sidebar, and editor when nothing is selected.
     */

    interface Props {
        icon?: string;
        title: string;
        description?: string;
    }

    let { icon, title, description }: Props = $props();
</script>

<div
    class="flex flex-col items-center justify-center gap-2 p-8 text-center text-muted-foreground"
>
    {#if icon}
        <span class="text-4xl">{icon}</span>
    {/if}
    <p class="text-sm font-medium">{title}</p>
    {#if description}
        <p class="text-xs">{description}</p>
    {/if}
</div>
