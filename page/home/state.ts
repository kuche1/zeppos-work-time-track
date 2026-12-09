import * as persistent_storage from '../../utils/persistent_storage'

const KEY_NAME = 'state'

export class State {
    work_min: number
    eat_min: number
    total_min: number
    last_tick_ms: number
    state: 'before-work' | 'work' | 'eat' | 'home' // TODO: rename `home` to `after-work`

    ////////// constructor

    // wow... what a stupid shorthand workaround type shit
    // for classmethod initialiser
    private constructor(f: {
        work_min: number
        eat_min: number
        total_min: number
        last_tick_ms: number
        state: 'before-work' | 'work' | 'eat' | 'home'
    }) {
        this.work_min = f.work_min
        this.eat_min = f.eat_min
        this.total_min = f.total_min
        this.last_tick_ms = f.last_tick_ms
        this.state = f.state
    }

    static #new_before_work(): State {
        return new State({
            work_min: -60 * 7.5,
            eat_min: -60 * 0.5,
            total_min: -60 * 8.5,
            last_tick_ms: 0, // this needs to be set later
            state: 'before-work',
        })
    }

    static new(): State {
        const res = persistent_storage.load(KEY_NAME)
        if (res === undefined) {
            // TODO: signify that this is not from persistent storage
            // actually, now that i think about it, `tick` should probable be here
            // since we would not have to worry about `last_tick_ms` being initialised on startup
            // BUT there is still the `tick` timeout in main, so maybe we should add `redraw` and leave
            // `tick` be a separate thing
            return this.#new_before_work()
        }

        const raw = res as string

        const parsed = JSON.parse(raw) as State

        // TODO: maybe add a check that makes sure that the loaded thing really is `State`
        return new State(parsed)
    }

    ////////// persistent storage

    // TODO: maybe call this in on_destroy, just in case
    save_to_persistent_storage(): void {
        persistent_storage.save(KEY_NAME, JSON.stringify(this))
    }

    clear_persistent_storage(): void {
        persistent_storage.clear()
    }

    //////////

    /**
     * returns the elapsed time in ms
     */
    update_last_tick_ms(): number {
        const now_ms = Date.now()
        const last_tick_ms = this.last_tick_ms

        this.last_tick_ms = now_ms

        const elapsed_ms = now_ms - last_tick_ms

        return elapsed_ms
    }
}
