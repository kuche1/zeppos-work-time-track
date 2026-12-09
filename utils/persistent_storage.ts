// TODO: maybe keep this as the low-level interface (and rename it)
// then create a generic class around the type stored so that the user
// won't have to struggle with changing a billion types

// TODO: due to the fucky nature of this new approach, I think we would really
// benefit from some versioning mechanish

// I don't know if this "slot0, slot1, ptr" thing really is needed, `localStorage.setItem` may
// turn out to be atomic after all, but I want to be 1000% sure that I won't loose any data

import { localStorage } from '@zos/storage'

// these all need to be the same length so that no user fuckery can mess them up
const CURRENT_SLOT = 'P'
const SLOT_0 = '0'
const SLOT_1 = '1'

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
type AnythingButUndefined = {} | null

export function save(key: string, value: AnythingButUndefined): void {
    // this approach is less resource-intensive (only update 1 pointer)
    // instead of write the whole data again, then have 1 more slot for
    // weather the 2nd write succeeded
    // BUT if something goes wrong, it's worse (and you can potentially end
    // up with more garbage data (altho now that i think about it, it it
    // really true?))

    let current_slot = load_current_slot(key)
    if (current_slot === undefined) {
        current_slot = SLOT_1
    }

    let next_slot
    if (current_slot == SLOT_0) {
        next_slot = SLOT_1
    } else if (current_slot == SLOT_1) {
        next_slot = SLOT_0
    } else {
        // some fuckery must have happened between different versions of this lib
        // TODO: log ?
        next_slot = SLOT_0
    }

    // save the data
    localStorage.setItem(next_slot + key, value)

    // update the pointer
    localStorage.setItem(CURRENT_SLOT + key, next_slot)

    // delete the old data
    localStorage.removeItem(current_slot + key) // TODO: is this going to crash if it does not exist
}

/**
 * returns `undefined` if the key is not present
 */
export function load(key: string): AnythingButUndefined | undefined {
    const current_slot = load_current_slot(key)
    if (current_slot === undefined) {
        return undefined
    }

    return localStorage.getItem(current_slot + key, undefined)
}

export function clear(): void {
    localStorage.clear()
}

// TODO: maybe make `slot` type
function load_current_slot(key: string): string | undefined {
    return localStorage.getItem(CURRENT_SLOT + key, undefined) as string
}
