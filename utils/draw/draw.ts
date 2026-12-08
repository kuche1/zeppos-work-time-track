// Only some functions return the produced widget, this is intentional as to avoid bloat

import { ScreenScale } from '../screen_scale'
import * as hmUI from '@zos/ui'
import { px } from '@zos/utils'
import { Label } from './label'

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

    button(x_from: number, x_to: number, y_from: number, y_to: number, text: string, on_click: () => void): void {
        x_from = this.#ss.x(x_from)
        x_to = this.#ss.x(x_to)
        y_from = this.#ss.y(y_from)
        y_to = this.#ss.y(y_to)

        const x = x_from
        const w = x_to - x_from
        const y = y_from
        const h = y_to - y_from

        hmUI.createWidget(hmUI.widget.BUTTON, {
            x: x, y: y, w: w, h: h,
            normal_color: 0x333333, // TODO: make this more stylish
            press_color: 0x666666,
            text: text,
            text_size: px(36),
            click_func: on_click,
        })
    }
}
