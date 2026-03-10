// ──────────────────────────────────────────────
// Lyra — Selection State
// ──────────────────────────────────────────────
//
// Tracks which directory is currently active and which files are selected.
// The sidebar sets `currentDirectory`; the track list reads it.
// Multi-select works freely across any visible files.

// ─── Reactive State ──────────────────────────

/** virtualPath of the currently active directory (shown in the track list). */
let currentDirectory: string | null = $state(null);

/** virtualPaths of currently selected files (checked in the track list). */
let selectedTracks: Set<string> = $state(new Set());

// ─── Accessors ───────────────────────────────

export function getCurrentDirectory(): string | null {
    return currentDirectory;
}

export function getSelectedTracks(): ReadonlySet<string> {
    return selectedTracks;
}

/** Navigates to a directory. Clears the current selection. */
export function navigateTo(virtualPath: string): void {
    currentDirectory = virtualPath;
    selectedTracks = new Set();
}

/** Toggles a single track's selection state. */
export function toggleTrack(virtualPath: string): void {
    const next = new Set(selectedTracks);
    if (next.has(virtualPath)) {
        next.delete(virtualPath);
    } else {
        next.add(virtualPath);
    }
    selectedTracks = next;
}

/** Selects all given tracks (replaces current selection). */
export function selectAll(virtualPaths: string[]): void {
    selectedTracks = new Set(virtualPaths);
}

/** Clears all selections. */
export function clearSelection(): void {
    selectedTracks = new Set();
}

/** Returns true if the given track is currently selected. */
export function isSelected(virtualPath: string): boolean {
    return selectedTracks.has(virtualPath);
}
