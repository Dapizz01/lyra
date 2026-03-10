// ──────────────────────────────────────────────
// Lyra — Virtual Filesystem State
// ──────────────────────────────────────────────
//
// Single source of truth for the virtual file tree and the FSA handle map.
// The UI reads `roots` reactively. All real file I/O goes through `handleMap`.

import type { FsNode } from '$lib/types';

// ─── Reactive State ──────────────────────────

/** Top-level mounted directories. Each `showDirectoryPicker()` call adds one entry. */
let roots: FsNode[] = $state([]);

// ─── Handle Map (non-reactive) ───────────────

/**
 * Flat map from virtualPath → FSA handle.
 * Not reactive — handles are never rendered directly.
 * Keyed by the same `virtualPath` used in `FsNode`.
 */
const handleMap = new Map<string, FileSystemDirectoryHandle | FileSystemFileHandle>();

// ─── Accessors ───────────────────────────────

/** Returns a readonly snapshot of the current roots. */
export function getRoots(): readonly FsNode[] {
    return roots;
}

/** Appends a new root directory to the virtual tree. */
export function addRoot(node: FsNode): void {
    roots = [...roots, node];
}

/**
 * Sets the children of a directory node identified by `virtualPath`.
 * Used during lazy expansion of collapsed directories.
 */
export function setChildren(virtualPath: string, children: FsNode[]): void {
    roots = roots.map((root) => setChildrenRecursive(root, virtualPath, children));
}

/** Stores a handle in the flat map. */
export function setHandle(
    virtualPath: string,
    handle: FileSystemDirectoryHandle | FileSystemFileHandle,
): void {
    handleMap.set(virtualPath, handle);
}

/** Retrieves a handle from the flat map. Returns `undefined` if not found. */
export function getHandle(
    virtualPath: string,
): FileSystemDirectoryHandle | FileSystemFileHandle | undefined {
    return handleMap.get(virtualPath);
}

/** Removes all roots and clears the handle map. */
export function reset(): void {
    roots = [];
    handleMap.clear();
}

// ─── Helpers ─────────────────────────────────

/** Recursively locates a directory node and replaces its children. */
function setChildrenRecursive(
    node: FsNode,
    targetPath: string,
    children: FsNode[],
): FsNode {
    if (node.kind === 'file') return node;
    if (node.virtualPath === targetPath) {
        return { ...node, children };
    }
    return {
        ...node,
        children: node.children.map((child) =>
            setChildrenRecursive(child, targetPath, children),
        ),
    };
}
