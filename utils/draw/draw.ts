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

    label(x: number, y: number, w: number, h: number, text: string): Label {
        x = this.#ss.x(x)
        y = this.#ss.y(y)
        w = this.#ss.x(w)
        h = this.#ss.y(h)
        return new Label(x, y, w, h, text)
    }

    button(x: number, y: number, w: number, h: number, text: string, on_click: () => void): void {
        x = this.#ss.x(x)
        y = this.#ss.y(y)
        w = this.#ss.x(w)
        h = this.#ss.y(h)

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
