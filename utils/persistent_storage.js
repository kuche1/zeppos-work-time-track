import { localStorage } from '@zos/storage';
export function save(key, value) {
    localStorage.setItem(key, value);
}
/**
 * returns `undefined` if the key is not present
 */
export function load(key) {
    return localStorage.getItem(key, undefined);
}
export function clear() {
    localStorage.clear();
}
