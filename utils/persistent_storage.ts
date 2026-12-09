// TODO: maybe keep this as the low-level interface (and rename it)
// then create a generic class around the type stored so that the user
// won't have to struggle with changing a billion types

import { localStorage } from '@zos/storage'

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
type AnythingButUndefined = {} | null

export function save(key: string, value: AnythingButUndefined): void {
    localStorage.setItem(key, value)
}

/**
 * returns `undefined` if the key is not present
 */
export function load(key: string): AnythingButUndefined | undefined {
    return localStorage.getItem(key, undefined)
}

export function clear(): void {
    localStorage.clear()
}
