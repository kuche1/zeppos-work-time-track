import { Draw } from '../../utils/draw/draw'
import { Label } from '../../utils/draw/label'

class TimeTracker {
    #lbl_work
    #lbl_eat
    #lbl_total
    #work_min
    #eat_min
    #total_min
    #last_tick_ms: number | null

    constructor(lbl_work: Label, lbl_eat: Label, lbl_total: Label) {
        this.#lbl_work = lbl_work
        this.#lbl_eat = lbl_eat
        this.#lbl_total = lbl_total

        this.#work_min = -60 * 7.5
        this.#eat_min = -60 * 0.5
        this.#total_min = -60 * 8.5

        this.#last_tick_ms = null
    }

    draw(): void {
        this.#lbl_work.set_text((this.#work_min / 60).toFixed(4))
        this.#lbl_eat.set_text((this.#eat_min / 60).toFixed(4))
        this.#lbl_total.set_text((this.#total_min / 60).toFixed(4))
    }

    #tick_min(): number | null {
        const now_ms = Date.now()
        const last_tick_ms = this.#last_tick_ms

        this.#last_tick_ms = now_ms

        if (last_tick_ms === null) {
            return null
        }

        const elapsed_ms = now_ms - last_tick_ms
        const elapsed = elapsed_ms / 1_000 / 60

        return elapsed
    }

    enter_office(): void {
        const time_elapsed_min = this.#tick_min()

        if (time_elapsed_min === null) {
            return
        }

        this.#eat_min += time_elapsed_min
        this.#total_min += time_elapsed_min

        this.draw()
    }

    exit_office(): void {
        const time_elapsed_min = this.#tick_min()

        if (time_elapsed_min === null) {
            // TODO: signify the error somehow
            return
        }

        this.#work_min += time_elapsed_min
        this.#total_min += time_elapsed_min

        this.draw()
    }
}

Page({
    build() {
        const draw = new Draw()

        draw.label(0, 0.5, 0.15, 0.20, 'Work:', 'right')
        draw.label(0, 0.5, 0.20, 0.25, 'Eat:', 'right')
        draw.label(0, 0.5, 0.25, 0.30, 'Total:', 'right')

        const lbl_work = draw.label(0.5, 0.75, 0.15, 0.20, '', 'right')
        const lbl_eat = draw.label(0.5, 0.75, 0.20, 0.25, '', 'right')
        const lbl_total = draw.label(0.5, 0.75, 0.25, 0.30, '', 'right')

        const tt = new TimeTracker(lbl_work, lbl_eat, lbl_total)
        tt.draw()

        const btn_enter_office = draw.button(0.05, 0.95, 0.35, 0.95, 'Enter Office', () => {
            tt.enter_office()
            btn_enter_office.hide() // TODO: these 2 need to be called from tt
            btn_exit_office.show()
        })

        const btn_exit_office = draw.button(0.05, 0.95, 0.35, 0.95, 'Exit Office', () => {
            tt.exit_office()
            btn_enter_office.show()
            btn_exit_office.hide()
        })
        btn_exit_office.hide()
    },
})
