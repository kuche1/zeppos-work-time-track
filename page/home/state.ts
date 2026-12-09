
export type State = {
    work_min: number
    eat_min: number
    total_min: number
    last_tick_ms: number
    state: 'work' | 'eat' | 'home'
}
