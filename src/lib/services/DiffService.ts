// ──────────────────────────────────────────────
// Lyra — Diff Service
// ──────────────────────────────────────────────
//
// Pure function: compares original vs. draft TrackMetadata
// and returns a list of field-level changes for the DiffDialog.

import type { TrackMetadata, MetadataChange } from '$lib/types';

/** Human-readable labels for each metadata field. */
const FIELD_LABELS: Record<keyof TrackMetadata, string> = {
    title: 'Title',
    artist: 'Artist',
    album: 'Album',
    albumArtist: 'Album Artist',
    year: 'Year',
    trackNumber: 'Track Number',
    trackTotal: 'Track Total',
    discNumber: 'Disc Number',
    discTotal: 'Disc Total',
    genre: 'Genre',
    comment: 'Comment',
    coverArt: 'Cover Art',
    coverArtMime: 'Cover Art Format',
};

/**
 * Compares two TrackMetadata objects and returns a list of changes.
 * Pure function — no side effects.
 */
export function compare(
    original: TrackMetadata,
    draft: TrackMetadata,
): MetadataChange[] {
    const changes: MetadataChange[] = [];

    for (const key of Object.keys(FIELD_LABELS) as (keyof TrackMetadata)[]) {
        if (key === 'coverArt') {
            if (!coverArtEqual(original.coverArt, draft.coverArt)) {
                changes.push({
                    field: key,
                    label: FIELD_LABELS[key],
                    originalValue: original.coverArt ? `${original.coverArt.length} bytes` : null,
                    draftValue: draft.coverArt ? `${draft.coverArt.length} bytes` : null,
                });
            }
            continue;
        }

        if (original[key] !== draft[key]) {
            changes.push({
                field: key,
                label: FIELD_LABELS[key],
                originalValue: original[key],
                draftValue: draft[key],
            });
        }
    }

    return changes;
}

/** Byte-level comparison of two cover art arrays. */
function coverArtEqual(
    a: Uint8Array | null,
    b: Uint8Array | null,
): boolean {
    if (a === null && b === null) return true;
    if (a === null || b === null) return false;
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
        if (a[i] !== b[i]) return false;
    }
    return true;
}
