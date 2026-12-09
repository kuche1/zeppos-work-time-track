// another incorrect type hint by the zepp developers

import '@zos/storage'

declare module '@zos/storage' {
    interface localStorage {
        getItem(key: string, defaultValue?: unknown): unknown
    }
}
