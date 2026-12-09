import { localStorage } from '@zos/storage';
export function save(key, value) {
    localStorage.setItem(key, value);
}
export function load(key) {
    return localStorage.getItem(key, undefined);
}
export function clear() {
    localStorage.clear();
}
