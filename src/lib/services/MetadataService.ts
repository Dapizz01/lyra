// ──────────────────────────────────────────────
// Lyra — Metadata Service
// ──────────────────────────────────────────────
//
// Promise-based wrapper around the metadata worker.
// Callers never interact with postMessage directly.
//
// Reading: music-metadata (via worker)
// Writing: taglib-wasm (via worker, lazy-loaded on first save)

import type {
    TrackSummary,
    TrackMetadata,
    WorkerRequest,
    WorkerResponse,
} from '$lib/types';

// ─── Worker Instance ─────────────────────────

let worker: Worker | null = null;

/** Pending Promise resolvers, keyed by request ID. */
const pending = new Map<
    string,
    { resolve: (value: unknown) => void; reject: (reason: unknown) => void }
>();

/** Lazily creates the worker on first use. */
function getWorker(): Worker {
    if (!worker) {
        worker = new Worker(
            new URL('$lib/workers/metadata.worker.ts', import.meta.url),
            { type: 'module' },
        );
        worker.addEventListener('message', handleResponse);
        worker.addEventListener('error', (e) => {
            console.error('[MetadataService] Worker error:', e.message);
        });
    }
    return worker;
}

/** Handles incoming messages from the worker. */
function handleResponse(event: MessageEvent<WorkerResponse>): void {
    const msg = event.data;
    const entry = pending.get(msg.id);
    if (!entry) return;
    pending.delete(msg.id);

    if (msg.type === 'error') {
        entry.reject(new Error(msg.error));
    } else {
        entry.resolve(msg.result);
    }
}

/** Sends a request to the worker and returns a typed Promise. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function request<T>(msg: Record<string, any>): Promise<T> {
    const id = crypto.randomUUID();
    return new Promise<T>((resolve, reject) => {
        pending.set(id, {
            resolve: resolve as (value: unknown) => void,
            reject,
        });
        getWorker().postMessage({ ...msg, id });
    });
}

// ─── Public API ──────────────────────────────

/**
 * Parses lightweight metadata for the track list.
 * Uses music-metadata.parseBlob() in the worker — only reads tag bytes.
 */
export function parseSummary(handle: FileSystemFileHandle): Promise<TrackSummary> {
    return request<TrackSummary>({ type: 'parseSummary', handle });
}

/**
 * Parses full metadata for the editor.
 * Uses music-metadata.parseBlob() in the worker — includes full-resolution cover art.
 */
export function parseFull(handle: FileSystemFileHandle): Promise<TrackMetadata> {
    return request<TrackMetadata>({ type: 'parseFull', handle });
}

/**
 * Writes metadata to a file.
 * Uses taglib-wasm in the worker — loads the full file, re-tags, and writes back via FSA.
 * taglib-wasm WASM binary is lazy-loaded on first write.
 */
export function write(
    handle: FileSystemFileHandle,
    metadata: TrackMetadata,
): Promise<void> {
    return request<void>({ type: 'write', handle, metadata });
}
