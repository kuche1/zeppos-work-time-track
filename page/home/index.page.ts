import { Draw } from '../../utils/draw/draw'

class TimeTracker {
    lbl_work
    lbl_eat
    lbl_total
    work_min
    eat_min
    total_min
    last_tick_ms
    in_office

    constructor(draw: Draw) {
        this.work_min = -60 * 7.5
        this.eat_min = -60 * 0.5
        this.total_min = -60 * 8.5

        // TODO: we need a scene leading to this one with a single "enter office" button
        this.last_tick_ms = Date.now()

        this.in_office = true

        //////////

        draw.label(0, 0.5, 0.15, 0.20, 'Work:', 'right')
        draw.label(0, 0.5, 0.20, 0.25, 'Eat:', 'right')
        draw.label(0, 0.5, 0.25, 0.30, 'Total:', 'right')

        this.lbl_work = draw.label(0.5, 0.9, 0.15, 0.20, '', 'left')
        this.lbl_eat = draw.label(0.5, 0.9, 0.20, 0.25, '', 'left')
        this.lbl_total = draw.label(0.5, 0.9, 0.25, 0.30, '', 'left')

        this.update_lbl_work()
        this.update_lbl_eat()
        this.update_lbl_total()

        const btn_enter_office = draw.button(0.05, 0.95, 0.35, 0.95, 'Enter Office', () => {
            this.enter_office()
            btn_enter_office.hide()
            btn_exit_office.show()
        })
        btn_enter_office.hide()

        const btn_exit_office = draw.button(0.05, 0.95, 0.35, 0.95, 'Exit Office', () => {
            this.exit_office()
            btn_enter_office.show()
            btn_exit_office.hide()
        })
        // btn_exit_office.hide()

        this.tick()

        // TODO: eat is empty on the first start
    }

    dt_min(): number {
        const now_ms = Date.now()
        const last_tick_ms = this.last_tick_ms

        this.last_tick_ms = now_ms

        const elapsed_ms = now_ms - last_tick_ms
        const elapsed = elapsed_ms / 1_000 / 60

        return elapsed
    }

    tick(): void {
        const time_elapsed_min = this.dt_min()

        this.total_min += time_elapsed_min
        this.update_lbl_total()

        if (this.in_office) {
            this.work_min += time_elapsed_min
            this.update_lbl_work()
        } else {
            this.eat_min += time_elapsed_min
            this.update_lbl_eat()
        }
    }

    // TODO: move the button hide show code here ?
    enter_office(): void {
        this.tick()
        this.in_office = true
    }

    exit_office(): void {
        this.tick()
        this.in_office = false
    }

    update_lbl_work(): void {
        let sign = '+'

        let time_min = this.work_min
        if (time_min < 0) {
            time_min *= -1
            sign = '-'
        }

        const hours = Math.trunc(time_min / 60)
        const minutes = (time_min - (hours * 60)).toFixed(4)
        this.lbl_work.set_text(`${sign}${hours}:${minutes}`)
    }

    update_lbl_eat(): void {
        let sign = '+'

        let time_min = this.eat_min
        if (time_min < 0) {
            time_min *= -1
            sign = '-'
        }

        const hours = Math.trunc(time_min / 60)
        const minutes = (time_min - (hours * 60)).toFixed(4)
        this.lbl_eat.set_text(`${sign}${hours}:${minutes}`)
    }

    update_lbl_total(): void {
        let sign = '+'

        let time_min = this.total_min
        if (time_min < 0) {
            time_min *= -1
            sign = '-'
        }

        const hours = Math.trunc(time_min / 60)
        const minutes = (time_min - (hours * 60)).toFixed(4)
        this.lbl_total.set_text(`${sign}${hours}:${minutes}`)
    }
}

let timer: number | undefined

Page({
    build() {
        const draw = new Draw()

        const tt = new TimeTracker(draw)

        timer = setInterval(() => { tt.tick() }, 1_000)
        // claude told me that in JS a funmction that has not yet returned
        // cannot get interrupted by setInterval's callback
    },

    onDestroy() {
        clearInterval(timer)
    },
})
