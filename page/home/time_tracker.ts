import { Draw } from '../../utils/draw/draw'
import { Label } from '../../utils/draw/label'
import { exit } from '@zos/router'
import { localStorage } from '@zos/storage'
import { State } from './state'

const LABELS_MEET_POINT_X = 0.45
const LABELS_SPACE_X = 0.01

export class TimeTracker {
    #lbl_work
    #lbl_eat
    #lbl_total
    #state: State

    constructor(draw: Draw) {
        this.#state = {
            work_min: -60 * 7.5,
            eat_min: -60 * 0.5,
            total_min: -60 * 8.5,
            last_tick_ms: Date.now(), // TODO: we need a scene leading to this one with a single "enter office" button
            state: 'work',
        }

        //////////

        draw.label(0, LABELS_MEET_POINT_X, 0.15, 0.20, 'Work:', 'right')
        draw.label(0, LABELS_MEET_POINT_X, 0.20, 0.25, 'Eat:', 'right')
        draw.label(0, LABELS_MEET_POINT_X, 0.25, 0.30, 'Total:', 'right')

        this.#lbl_work = draw.label(LABELS_MEET_POINT_X + LABELS_SPACE_X, 0.9, 0.15, 0.20, '', 'left')
        this.#lbl_eat = draw.label(LABELS_MEET_POINT_X + LABELS_SPACE_X, 0.9, 0.20, 0.25, '', 'left')
        this.#lbl_total = draw.label(LABELS_MEET_POINT_X + LABELS_SPACE_X, 0.9, 0.25, 0.30, '', 'left')

        this.#update_lbl_work()
        this.#update_lbl_eat()
        this.#update_lbl_total()

        const btn_go_work = draw.button(0.05, 0.95, 0.35, 0.95, 'Go Work', () => {
            this.#go_work()
            btn_go_work.hide()
            btn_go_eat.show()
            btn_go_home.show()
            btn_reset_data.hide()
        })
        btn_go_work.hide()

        const btn_go_eat = draw.button(0.05, 0.95, 0.35, 0.64, 'Go Eat', () => {
            this.#go_eat()
            btn_go_work.show()
            btn_go_eat.hide()
            btn_go_home.hide()
            btn_reset_data.hide()
        })

        const btn_go_home = draw.button(0.05, 0.95, 0.66, 0.95, 'Go Home', () => {
            this.#go_home()
            btn_go_work.hide()
            btn_go_eat.hide()
            btn_go_home.hide()
            btn_reset_data.show()
        })

        const btn_reset_data = draw.button(0.05, 0.95, 0.35, 0.95, 'Reset Data and Exit', () => {
            // TODO: maybe make 1 more fnc - this.#reset_data or maybe this.#go_exit
            // and call it here
            exit()
        })
        btn_reset_data.hide()

        this.tick()
    }

    #dt_min(): number {
        const now_ms = Date.now()
        const last_tick_ms = this.#state.last_tick_ms

        this.#state.last_tick_ms = now_ms

        const elapsed_ms = now_ms - last_tick_ms
        const elapsed = elapsed_ms / 1_000 / 60

        return elapsed
    }

    tick(): void {
        switch (this.#state.state) {
            case 'work':
            case 'eat': {
                const time_elapsed_min = this.#dt_min()

                this.#state.total_min += time_elapsed_min
                this.#update_lbl_total()

                switch (this.#state.state) {
                    case 'work':
                        this.#state.work_min += time_elapsed_min
                        this.#update_lbl_work()
                        break
                    case 'eat':
                        this.#state.eat_min += time_elapsed_min
                        this.#update_lbl_eat()
                        break
                    default:
                        this.#state.state satisfies never
                }
            }; break

            case 'home':
                break

            default:
                this.#state.state satisfies never
        }
    }

    // TODO: maybe call this in on_destroy, just in case
    // TODO: use the A,B saves, in case setItem is not atomic
    // TODO: implement load
    // TODO: clear the storage when exiting
    // TODO: should this be a method of the state?
    // TODO: test that this actually works
    #save_to_persistent_storage(): void {
        localStorage.setItem('time_tracker_state', JSON.stringify(this.#state))
    }

    ////////// state change

    // TODO: should all these be moved to `State` ?

    // TODO: move the button hide show code here ?
    #go_work(): void {
        this.tick()
        this.#state.state = 'work'
        this.#save_to_persistent_storage()
    }

    #go_eat(): void {
        this.tick()
        this.#state.state = 'eat'
        this.#save_to_persistent_storage()
    }

    #go_home(): void {
        this.tick()
        this.#state.state = 'home'
        this.#save_to_persistent_storage()
    }

    ////////// update label

    #update_lbl_work(): void {
        this.#update_lbl(this.#lbl_work, this.#state.work_min)
    }

    #update_lbl_eat(): void {
        this.#update_lbl(this.#lbl_eat, this.#state.eat_min)
    }

    #update_lbl_total(): void {
        this.#update_lbl(this.#lbl_total, this.#state.total_min)
    }

    #update_lbl(label: Label, time_min: number): void {
        let sign = '+'

        if (time_min < 0) {
            time_min *= -1
            sign = '-'
        }

        const hours = Math.trunc(time_min / 60)
        const minutes = (time_min - (hours * 60)).toFixed(4)
        label.set_text(`${sign}${hours}:${minutes}`)
    }
}