import { Draw } from '../../utils/draw/draw'
import { Label } from '../../utils/draw/label'
import { exit } from '@zos/router'
import { State } from './state'

const LABELS_STATIC_Y_FROM = 0.15
const LABELS_STATIC_Y_TO = 0.20

const LABELS_DYNAMIC_Y_FROM = 0.21
const LABELS_DYNAMIC_Y_TO = 0.26

export class TimeTracker {
    #state: State
    #lbl_work
    #lbl_eat
    #lbl_total
    #btn_go_work
    #btn_go_eat
    #btn_go_home
    #btn_go_reset_data_and_exit
    #timer_update_screen

    constructor(draw: Draw) {
        ////////// load state

        this.#state = State.new()

        ////////// draw labels

        draw.label(0.00, 0.33, LABELS_STATIC_Y_FROM, LABELS_STATIC_Y_TO, 'Work')
        draw.label(0.33, 0.66, LABELS_STATIC_Y_FROM, LABELS_STATIC_Y_TO, 'Eat')
        draw.label(0.66, 1.00, LABELS_STATIC_Y_FROM, LABELS_STATIC_Y_TO, 'Total')

        this.#lbl_work = draw.label(0.00, 0.33, LABELS_DYNAMIC_Y_FROM, LABELS_DYNAMIC_Y_TO, '')
        this.#lbl_eat = draw.label(0.33, 0.66, LABELS_DYNAMIC_Y_FROM, LABELS_DYNAMIC_Y_TO, '',)
        this.#lbl_total = draw.label(0.66, 1.00, LABELS_DYNAMIC_Y_FROM, LABELS_DYNAMIC_Y_TO, '')

        this.#update_lbl_work()
        this.#update_lbl_eat()
        this.#update_lbl_total()

        ////////// draw buttons

        this.#btn_go_work = draw.button(0.05, 0.95, 0.35, 0.95, 'Go Work', () => { this.#go_work() })

        this.#btn_go_eat = draw.button(0.05, 0.95, 0.35, 0.64, 'Go Eat', () => { this.#go_eat() })

        this.#btn_go_home = draw.button(0.05, 0.95, 0.66, 0.95, 'Go Home', () => { this.#go_home() })

        this.#btn_go_reset_data_and_exit = draw.button(0.05, 0.95, 0.35, 0.95, 'Reset Data and Exit', () => { this.#go_reset_data_and_exit() })

        this.#widget_hide_show_based_on_state()

        ////////// update screen

        this.#tick_and_update_screen()

        ////////// periodically update screen

        this.#timer_update_screen = setInterval(
            () => { this.#tick_and_update_screen() },
            1_000,
        )
        // claude told me that in JS a funmction that has not yet returned
        // cannot get interrupted by setInterval's callback
    }

    #tick_and_update_screen(): void {
        switch (this.#state.state) {
            case 'before-work':
                this.#state.update_last_tick_ms()
                // update it, otherwise it's going to be an invalid value
                break

            case 'work':
            case 'eat': {
                const time_elapsed_min = this.#state.update_last_tick_ms() / 1_000 / 60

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

            case 'after-work':
                break

            default:
                this.#state.state satisfies never
        }
    }

    #widget_hide_show_based_on_state(): void {
        switch (this.#state.state) {
            case 'before-work':
                this.#btn_go_work.show() // TODO: should we make another button just for clarity?
                this.#btn_go_eat.hide()
                this.#btn_go_home.hide()
                this.#btn_go_reset_data_and_exit.hide()

                this.#lbl_work.set_highligt(false)
                this.#lbl_eat.set_highligt(false)
                this.#lbl_total.set_highligt(false)

                break

            case 'work':
                this.#btn_go_work.hide()
                this.#btn_go_eat.show()
                this.#btn_go_home.show()
                this.#btn_go_reset_data_and_exit.hide()

                this.#lbl_work.set_highligt(true)
                this.#lbl_eat.set_highligt(false)
                this.#lbl_total.set_highligt(true)

                break

            case 'eat':
                this.#btn_go_work.show()
                this.#btn_go_eat.hide()
                this.#btn_go_home.hide()
                this.#btn_go_reset_data_and_exit.hide()

                this.#lbl_work.set_highligt(false)
                this.#lbl_eat.set_highligt(true)
                this.#lbl_total.set_highligt(true)

                break

            case 'after-work':
                this.#btn_go_work.hide()
                this.#btn_go_eat.hide()
                this.#btn_go_home.hide()
                this.#btn_go_reset_data_and_exit.show()

                this.#lbl_work.set_highligt(false)
                this.#lbl_eat.set_highligt(false)
                this.#lbl_total.set_highligt(false)

                break

            default:
                this.#state.state satisfies never
        }
    }

    on_destroy(): void {
        // ever since we introduced the "before-work" state, we no longer
        // have a reason to save to persistent storage
        // EVEN MORE SO, we would introduce incorect behaviour in the case
        // where we are in the "click to reset data" screen since we would
        // write outdated data to persistent storage (in this state the
        // persistent storage is supposed to be fully clean with no
        // variables present)

        clearInterval(this.#timer_update_screen)
    }

    ////////// state change

    #go_work(): void {
        this.#tick_and_update_screen()
        this.#state.state = 'work'
        this.#state.save_to_persistent_storage()
        this.#widget_hide_show_based_on_state()
    }

    #go_eat(): void {
        this.#tick_and_update_screen()
        this.#state.state = 'eat'
        this.#state.save_to_persistent_storage()
        this.#widget_hide_show_based_on_state()
    }

    #go_home(): void {
        this.#tick_and_update_screen()
        this.#state.state = 'after-work'
        this.#state.save_to_persistent_storage()
        this.#widget_hide_show_based_on_state()
    }

    #go_reset_data_and_exit(): void {
        this.#state.clear_persistent_storage()
        exit()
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

        let time_sec = Math.trunc(time_min * 60)

        const hours = Math.trunc(time_sec / (60 * 60))
        time_sec -= hours * 60 * 60

        const minutes = Math.trunc(time_sec / 60)
        time_sec -= minutes * 60

        const seconds = time_sec

        const pad = (n: number): string => String(n).padStart(2, '0')
        label.set_text(`${sign}${hours}:${pad(minutes)}.${pad(seconds)}`)
    }
}