// ──────────────────────────────────────────────
// Lyra — Shared Type Definitions
// ──────────────────────────────────────────────

// ─── Virtual Filesystem ──────────────────────

/** Virtual filesystem node — no FSA handles, no metadata. */
export type FsNode =
    | { kind: 'dir'; virtualPath: string; name: string; children: FsNode[] }
    | { kind: 'file'; virtualPath: string; name: string };

/** Supported audio file extensions. */
export const SUPPORTED_EXTENSIONS = ['mp3', 'flac'] as const;
export type SupportedExtension = (typeof SUPPORTED_EXTENSIONS)[number];

// ─── Metadata ────────────────────────────────

/**
 * Lightweight metadata for track list display.
 * Produced by partial reads via `music-metadata.parseBlob()`.
 * Thumbnails are downscaled to ≤128×128 JPEG in the worker (~5–15 KB each).
 */
export interface TrackSummary {
    virtualPath: string;
    title: string;
    artist: string;
    album: string;
    duration: number | null;
    trackNumber: number | null;
    thumbnail: Blob | null;
}

/**
 * Full metadata for editing. Produced by full reads.
 * Cover art is full resolution — only loaded when a track is opened for editing.
 */
export interface TrackMetadata {
    title: string;
    artist: string;
    album: string;
    albumArtist: string;
    year: number | null;
    trackNumber: number | null;
    trackTotal: number | null;
    discNumber: number | null;
    discTotal: number | null;
    genre: string;
    comment: string;
    coverArt: Uint8Array | null;
    coverArtMime: string | null;
}

/** Creates an empty TrackMetadata with sensible defaults. */
export function emptyTrackMetadata(): TrackMetadata {
    return {
        title: '',
        artist: '',
        album: '',
        albumArtist: '',
        year: null,
        trackNumber: null,
        trackTotal: null,
        discNumber: null,
        discTotal: null,
        genre: '',
        comment: '',
        coverArt: null,
        coverArtMime: null,
    };
}

// ─── Editor ──────────────────────────────────

/**
 * A track in the editor — original snapshot + user draft for diffing.
 * `isDirty` is derived: true when any field in `draft` differs from `original`.
 */
export interface TrackDraft {
    virtualPath: string;
    /** Immutable snapshot captured at parse time. */
    original: TrackMetadata;
    /** User's working copy — mutated during editing. */
    draft: TrackMetadata;
    /** Timestamp from `file.lastModified` at read time, for external change detection. */
    readTimestamp: number;
}

// ─── Diff ────────────────────────────────────

/** A single field-level change between original and draft. */
export interface MetadataChange {
    field: keyof TrackMetadata;
    label: string;
    originalValue: unknown;
    draftValue: unknown;
}

// ─── Worker Communication ────────────────────

/**
 * Message sent to the metadata worker.
 * Each request carries a unique `id` for Promise-based correlation.
 */
export type WorkerRequest =
    | { id: string; type: 'parseSummary'; handle: FileSystemFileHandle }
    | { id: string; type: 'parseFull'; handle: FileSystemFileHandle }
    | { id: string; type: 'write'; handle: FileSystemFileHandle; metadata: TrackMetadata };

/**
 * Message received from the metadata worker.
 * Successful results carry the matching `id`; errors carry an `error` string.
 */
export type WorkerResponse =
    | { id: string; type: 'parseSummary'; result: TrackSummary }
    | { id: string; type: 'parseFull'; result: TrackMetadata }
    | { id: string; type: 'write'; result: void }
    | { id: string; type: 'error'; error: string };
