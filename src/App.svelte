<script lang="ts">
  /**
   * App.svelte — Root layout.
   * Two-zone layout: collapsible Sidebar + center Track List.
   * The MetadataSheet slides in from the right when a track is selected.
   */
  import AppSidebar from "$lib/components/sidebar/AppSidebar.svelte";
  import TrackList from "$lib/components/tracks/TrackList.svelte";
  import MetadataSheet from "$lib/components/editor/MetadataSheet.svelte";
</script>

<main
  class="flex h-screen w-screen overflow-hidden bg-background text-foreground"
>
  <!-- Sidebar — persistent directory navigator -->
  <AppSidebar />

  <!-- Center — track list for the selected directory -->
  <div class="flex-1 overflow-hidden">
    <TrackList />
  </div>

  <!-- Sheet — metadata editor overlay (conditionally rendered) -->
  <MetadataSheet />
</main>
