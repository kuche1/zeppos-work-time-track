import { Draw } from '../../utils/draw/draw'
import { Label } from '../../utils/draw/label'

class TimeTracker {
    #work
    #eat
    #total

    constructor() {
        this.#work = -60 * 7.5
        this.#eat = -60 * 0.5
        this.#total = -60 * 8.5
    }

    draw(lbl_work: Label, lbl_eat: Label, lbl_total: Label): void {
        lbl_work.set_text((this.#work / 60).toFixed(2))
        lbl_eat.set_text((this.#eat / 60).toFixed(2))
        lbl_total.set_text((this.#total / 60).toFixed(2))
    }
}

Page({
    build() {
        const draw = new Draw()
        const tt = new TimeTracker()

        draw.label(0, 0.5, 0.15, 0.20, 'Work:', 'right')
        draw.label(0, 0.5, 0.20, 0.25, 'Eat:', 'right')
        draw.label(0, 0.5, 0.25, 0.30, 'Total:', 'right')

        const lbl_work = draw.label(0.5, 0.7, 0.15, 0.20, '', 'right')
        const lbl_eat = draw.label(0.5, 0.7, 0.20, 0.25, '', 'right')
        const lbl_total = draw.label(0.5, 0.7, 0.25, 0.30, '', 'right')

        tt.draw(lbl_work, lbl_eat, lbl_total)

        const btn_enter_office = draw.button(0.05, 0.95, 0.35, 0.95, 'Enter Office', () => {
            btn_enter_office.hide()
            btn_exit_office.show()
        })

        const btn_exit_office = draw.button(0.05, 0.95, 0.35, 0.95, 'Exit Office', () => {
            btn_enter_office.show()
            btn_exit_office.hide()
        })
        btn_exit_office.hide()
    },
})
