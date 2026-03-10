// ──────────────────────────────────────────────
// Lyra — Editor State
// ──────────────────────────────────────────────
//
// Manages the metadata editor: open/close state and the TrackDraft map.
// Each open track has an original (immutable) + draft (editable) pair.

import type { TrackDraft, TrackMetadata } from '$lib/types';

// ─── Reactive State ──────────────────────────

/** Map of virtualPath → TrackDraft for currently open tracks. */
let drafts: Map<string, TrackDraft> = $state(new Map());

/** Whether the metadata editor sheet is open. */
let sheetOpen: boolean = $state(false);

// ─── Accessors ───────────────────────────────

export function getDrafts(): ReadonlyMap<string, TrackDraft> {
    return drafts;
}

export function getDraft(virtualPath: string): TrackDraft | undefined {
    return drafts.get(virtualPath);
}

export function isSheetOpen(): boolean {
    return sheetOpen;
}

/**
 * Opens a track for editing. Stores the original metadata as an immutable
 * snapshot and creates a mutable draft clone.
 */
export function openTrack(
    virtualPath: string,
    metadata: TrackMetadata,
    readTimestamp: number,
): void {
    const next = new Map(drafts);
    next.set(virtualPath, {
        virtualPath,
        original: metadata,
        draft: structuredClone(metadata),
        readTimestamp,
    });
    drafts = next;
    sheetOpen = true;
}

/** Closes the editor and clears all drafts. */
export function closeEditor(): void {
    sheetOpen = false;
    drafts = new Map();
}

/** Removes a single track from the editor. Closes the sheet if no drafts remain. */
export function removeTrack(virtualPath: string): void {
    const next = new Map(drafts);
    next.delete(virtualPath);
    drafts = next;
    if (next.size === 0) {
        sheetOpen = false;
    }
}

/**
 * Updates a field on the draft copy of a track.
 * The original snapshot remains untouched.
 */
export function updateDraft<K extends keyof TrackMetadata>(
    virtualPath: string,
    field: K,
    value: TrackMetadata[K],
): void {
    const existing = drafts.get(virtualPath);
    if (!existing) return;

    const next = new Map(drafts);
    next.set(virtualPath, {
        ...existing,
        draft: { ...existing.draft, [field]: value },
    });
    drafts = next;
}

/**
 * Returns true if the draft differs from the original for the given track.
 * Compares all scalar fields and cover art bytes.
 */
export function isDirty(virtualPath: string): boolean {
    const entry = drafts.get(virtualPath);
    if (!entry) return false;

    const { original: o, draft: d } = entry;

    // Compare scalar fields
    const scalarKeys: (keyof TrackMetadata)[] = [
        'title', 'artist', 'album', 'albumArtist', 'year',
        'trackNumber', 'trackTotal', 'discNumber', 'discTotal',
        'genre', 'comment', 'coverArtMime',
    ];
    for (const key of scalarKeys) {
        if (o[key] !== d[key]) return true;
    }

    // Compare cover art bytes
    if (o.coverArt === null && d.coverArt === null) return false;
    if (o.coverArt === null || d.coverArt === null) return true;
    if (o.coverArt.length !== d.coverArt.length) return true;
    for (let i = 0; i < o.coverArt.length; i++) {
        if (o.coverArt[i] !== d.coverArt[i]) return true;
    }

    return false;
}
