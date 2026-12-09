import { localStorage } from '@zos/storage'

export class State {
    work_min: number
    eat_min: number
    total_min: number
    last_tick_ms: number
    state: 'work' | 'eat' | 'home'

    // wow... what a stupid shorthand workaround type shit
    // for classmethod initialiser
    private constructor(f: {
        work_min: number
        eat_min: number
        total_min: number
        last_tick_ms: number
        state: 'work' | 'eat' | 'home'
    }) {
        this.work_min = f.work_min
        this.eat_min = f.eat_min
        this.total_min = f.total_min
        this.last_tick_ms = f.last_tick_ms
        this.state = f.state
    }

    static #new_clean(): State {
        return new State({
            work_min: -60 * 7.5,
            eat_min: -60 * 0.5,
            total_min: -60 * 8.5,
            last_tick_ms: Date.now(), // TODO: we need a scene leading to this one with a single "enter office" button
            state: 'work',
        })
    }

    static new(): State {
        return this.#new_clean()

        // TODO: unfinished

        // const raw = localStorage.getItem('time_tracker_state', undefined) as string | undefined

        // if (raw === undefined) {
        //     // TODO: signify that this is not from persistent storage
        //     // actually, now that i think about it, `tick` should probable be here
        //     // since we would not have to worry about `last_tick_ms` being initialised on startup
        //     // BUT there is still the `tick` timeout in main, so maybe we should add `redraw` and leave
        //     // `tick` be a separate thing
        //     return this.#new_clean()
        // }

        // // TODO: maybe add a check that makes sure that the loaded thing really is `State`
        // return JSON.parse(raw) as State
    }

    // TODO: use the A,B saves, in case setItem is not atomic
    // TODO: clear the storage when exiting
    // TODO: maybe call this in on_destroy, just in case
    // TODO: test that this actually works
    save_to_persistent_storage(): void {
        localStorage.setItem('state', JSON.stringify(this))
    }

    clear_persistent_storage(): void {
        localStorage.clear()
    }
}
