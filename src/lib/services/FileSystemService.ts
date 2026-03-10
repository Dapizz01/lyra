// ──────────────────────────────────────────────
// Lyra — File System Service
// ──────────────────────────────────────────────
//
// FSA operations: directory import, lazy expansion, handle retrieval,
// and permission management. Populates the virtual tree + handle map
// in fileSystem.svelte.ts.

import type { FsNode, SupportedExtension } from '$lib/types';
import { SUPPORTED_EXTENSIONS } from '$lib/types';
import { addRoot, setChildren, setHandle, getHandle } from '$lib/state/fileSystem.svelte';

// ─── Public API ──────────────────────────────

/**
 * Prompts the user to pick a directory, walks it (shallow), and adds it
 * as a new root in the virtual tree.
 */
export async function importDirectory(): Promise<void> {
    const dirHandle = await window.showDirectoryPicker({ mode: 'readwrite' });
    const rootPath = dirHandle.name;

    // Build the root node (children populated lazily on first expansion)
    const rootNode: FsNode = {
        kind: 'dir',
        virtualPath: rootPath,
        name: dirHandle.name,
        children: [],
    };

    setHandle(rootPath, dirHandle);
    addRoot(rootNode);
}

/**
 * Lazy-loads the children of a directory node.
 * Reads the directory handle, creates child FsNodes, and updates the virtual tree.
 */
export async function expandDirectory(virtualPath: string): Promise<FsNode[]> {
    const handle = getHandle(virtualPath);
    if (!handle || handle.kind !== 'directory') {
        throw new Error(`No directory handle found for "${virtualPath}"`);
    }

    const dirHandle = handle as FileSystemDirectoryHandle;
    const children: FsNode[] = [];

    for await (const entry of dirHandle.values()) {
        const childPath = `${virtualPath}/${entry.name}`;
        setHandle(childPath, entry as FileSystemDirectoryHandle | FileSystemFileHandle);

        if (entry.kind === 'directory') {
            children.push({
                kind: 'dir',
                virtualPath: childPath,
                name: entry.name,
                children: [], // populated lazily
            });
        } else if (isSupportedFile(entry.name)) {
            children.push({
                kind: 'file',
                virtualPath: childPath,
                name: entry.name,
            });
        }
    }

    // Sort: directories first, then files, both alphabetical
    children.sort((a, b) => {
        if (a.kind !== b.kind) return a.kind === 'dir' ? -1 : 1;
        return a.name.localeCompare(b.name);
    });

    setChildren(virtualPath, children);
    return children;
}

/**
 * Retrieves a file handle with permission check.
 * Throws if the handle is not found or permission is denied.
 */
export async function getFileHandle(
    virtualPath: string,
): Promise<FileSystemFileHandle> {
    const handle = getHandle(virtualPath);
    if (!handle || handle.kind !== 'file') {
        throw new Error(`No file handle found for "${virtualPath}"`);
    }

    const fileHandle = handle as FileSystemFileHandle;
    await ensurePermission(fileHandle, 'readwrite');
    return fileHandle;
}

/**
 * Queries the current permission state. If not granted, requests it.
 * Throws if the user denies permission.
 */
export async function ensurePermission(
    handle: FileSystemHandle,
    mode: FileSystemPermissionMode = 'read',
): Promise<void> {
    const status = await handle.queryPermission({ mode });
    if (status === 'granted') return;

    const requested = await handle.requestPermission({ mode });
    if (requested !== 'granted') {
        throw new Error(`Permission denied for "${handle.name}"`);
    }
}

// ─── Helpers ─────────────────────────────────

/** Returns true if the filename has a supported audio extension. */
function isSupportedFile(name: string): boolean {
    const ext = name.split('.').pop()?.toLowerCase();
    return ext !== undefined && SUPPORTED_EXTENSIONS.includes(ext as SupportedExtension);
}
