import { ScreenScale } from '../screen_scale'
import { Label } from './label'
import { Button } from './button'

export class Draw {
    #ss

    constructor() {
        this.#ss = new ScreenScale()
    }

    label(x_from: number, x_to: number, y_from: number, y_to: number, text: string, align_x: 'center' | 'left' | 'right' = 'center'): Label {
        x_from = this.#ss.x(x_from)
        x_to = this.#ss.x(x_to)
        y_from = this.#ss.y(y_from)
        y_to = this.#ss.y(y_to)

        const x = x_from
        const w = x_to - x_from
        const y = y_from
        const h = y_to - y_from

        return new Label(x, w, y, h, text, align_x)
    }

    button(x_from: number, x_to: number, y_from: number, y_to: number, text: string, on_click: () => void): Button {
        x_from = this.#ss.x(x_from)
        x_to = this.#ss.x(x_to)
        y_from = this.#ss.y(y_from)
        y_to = this.#ss.y(y_to)

        const x = x_from
        const w = x_to - x_from
        const y = y_from
        const h = y_to - y_from

        return new Button(x, w, y, h, text, on_click)
    }
}
