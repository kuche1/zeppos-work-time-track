import { Draw } from '../../utils/draw/draw'

class TimeTracker {
    lbl_work
    lbl_eat
    lbl_total
    work_min
    eat_min
    total_min
    last_tick_ms: number | null

    constructor(draw: Draw) {
        draw.label(0, 0.5, 0.15, 0.20, 'Work:', 'right')
        draw.label(0, 0.5, 0.20, 0.25, 'Eat:', 'right')
        draw.label(0, 0.5, 0.25, 0.30, 'Total:', 'right')

        this.lbl_work = draw.label(0.5, 0.75, 0.15, 0.20, '', 'right')
        this.lbl_eat = draw.label(0.5, 0.75, 0.20, 0.25, '', 'right')
        this.lbl_total = draw.label(0.5, 0.75, 0.25, 0.30, '', 'right')

        const btn_enter_office = draw.button(0.05, 0.95, 0.35, 0.95, 'Enter Office', () => {
            this.enter_office()
            btn_enter_office.hide() // TODO: these 2 need to be called from tt
            btn_exit_office.show()
        })

        const btn_exit_office = draw.button(0.05, 0.95, 0.35, 0.95, 'Exit Office', () => {
            this.exit_office()
            btn_enter_office.show()
            btn_exit_office.hide()
        })
        btn_exit_office.hide()

        //////////

        this.work_min = -60 * 7.5
        this.eat_min = -60 * 0.5
        this.total_min = -60 * 8.5

        // TODO: the solution for this null will be a previous
        // scene with a single "enter office" button
        this.last_tick_ms = null
    }

    draw(): void {
        this.lbl_work.set_text((this.work_min / 60).toFixed(4))
        this.lbl_eat.set_text((this.eat_min / 60).toFixed(4))
        this.lbl_total.set_text((this.total_min / 60).toFixed(4))
    }

    dt_min(): number | null {
        const now_ms = Date.now()
        const last_tick_ms = this.last_tick_ms

        this.last_tick_ms = now_ms

        if (last_tick_ms === null) {
            return null
        }

        const elapsed_ms = now_ms - last_tick_ms
        const elapsed = elapsed_ms / 1_000 / 60

        return elapsed
    }

    enter_office(): void {
        const time_elapsed_min = this.dt_min()

        if (time_elapsed_min === null) {
            return
        }

        this.eat_min += time_elapsed_min
        this.total_min += time_elapsed_min

        this.draw()
    }

    exit_office(): void {
        const time_elapsed_min = this.dt_min()

        if (time_elapsed_min === null) {
            // TODO: signify the error somehow
            return
        }

        this.work_min += time_elapsed_min
        this.total_min += time_elapsed_min

        this.draw()
    }
}

Page({
    build() {
        const draw = new Draw()
        const tt = new TimeTracker(draw)
        tt.draw()
    },
})
