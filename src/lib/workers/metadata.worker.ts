// ──────────────────────────────────────────────
// Lyra — Metadata Worker
// ──────────────────────────────────────────────
//
// Off-thread metadata I/O. Listens for WorkerRequest messages,
// dispatches to the appropriate handler, and returns WorkerResponse.
//
// Reading: music-metadata.parseBlob()
// Writing: taglib-wasm (lazy-loaded on first write)

import type { WorkerRequest, WorkerResponse } from '$lib/types';

// ─── Message Handler ─────────────────────────

self.addEventListener('message', async (event: MessageEvent<WorkerRequest>) => {
    const msg = event.data;

    try {
        switch (msg.type) {
            case 'parseSummary': {
                const result = await handleParseSummary(msg.handle);
                respond({ id: msg.id, type: 'parseSummary', result });
                break;
            }
            case 'parseFull': {
                const result = await handleParseFull(msg.handle);
                respond({ id: msg.id, type: 'parseFull', result });
                break;
            }
            case 'write': {
                await handleWrite(msg.handle, msg.metadata);
                respond({ id: msg.id, type: 'write', result: undefined });
                break;
            }
        }
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        respond({ id: msg.id, type: 'error', error: message });
    }
});

function respond(msg: WorkerResponse): void {
    self.postMessage(msg);
}

// ─── Handlers ────────────────────────────────
// TODO: Implement with music-metadata and taglib-wasm once dependencies are installed.

import type { TrackSummary, TrackMetadata } from '$lib/types';

async function handleParseSummary(
    handle: FileSystemFileHandle,
): Promise<TrackSummary> {
    // Placeholder — will use music-metadata.parseBlob()
    const file = await handle.getFile();
    void file; // suppress unused warning

    return {
        virtualPath: '', // populated by caller
        title: handle.name,
        artist: '',
        album: '',
        duration: null,
        trackNumber: null,
        thumbnail: null,
    };
}

async function handleParseFull(
    handle: FileSystemFileHandle,
): Promise<TrackMetadata> {
    // Placeholder — will use music-metadata.parseBlob()
    const file = await handle.getFile();
    void file; // suppress unused warning

    return {
        title: handle.name,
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

async function handleWrite(
    handle: FileSystemFileHandle,
    _metadata: TrackMetadata,
): Promise<void> {
    // Placeholder — will lazy-load taglib-wasm and re-tag the file
    void handle;
}
