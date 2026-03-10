// ──────────────────────────────────────────────
// FSA Type Extensions
// ──────────────────────────────────────────────
//
// The File System Access API permission methods and showDirectoryPicker
// are not yet in the default TypeScript lib types. These declarations
// extend the built-in types to cover the APIs Lyra depends on.

type FileSystemPermissionMode = 'read' | 'readwrite';

interface FileSystemPermissionDescriptor {
    mode?: FileSystemPermissionMode;
}

interface FileSystemHandle {
    queryPermission(descriptor?: FileSystemPermissionDescriptor): Promise<PermissionState>;
    requestPermission(descriptor?: FileSystemPermissionDescriptor): Promise<PermissionState>;
}

interface Window {
    showDirectoryPicker(options?: {
        id?: string;
        mode?: FileSystemPermissionMode;
        startIn?: FileSystemHandle | 'desktop' | 'documents' | 'downloads' | 'music' | 'pictures' | 'videos';
    }): Promise<FileSystemDirectoryHandle>;
    showOpenFilePicker(options?: {
        multiple?: boolean;
        excludeAcceptAllOption?: boolean;
        types?: Array<{
            description?: string;
            accept: Record<string, string[]>;
        }>;
    }): Promise<FileSystemFileHandle[]>;
}
