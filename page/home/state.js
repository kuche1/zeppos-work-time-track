export class State {
    work_min;
    eat_min;
    total_min;
    last_tick_ms;
    state;
    // wow... what a stupid shorthand workaround type shit
    // for classmethod initialiser
    constructor(f) {
        this.work_min = f.work_min;
        this.eat_min = f.eat_min;
        this.total_min = f.total_min;
        this.last_tick_ms = f.last_tick_ms;
        this.state = f.state;
    }
    static new_clean() {
        return new State({
            work_min: -60 * 7.5,
            eat_min: -60 * 0.5,
            total_min: -60 * 8.5,
            last_tick_ms: Date.now(), // TODO: we need a scene leading to this one with a single "enter office" button
            state: 'work',
        });
    }
}
