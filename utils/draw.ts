// Only some functions return the produced widget, this is intentional as to avoid bloat

import { ScreenScale } from './screen_scale'
import * as hmUI from '@zos/ui'
import { px } from '@zos/utils'

type Widget = ReturnType<typeof hmUI.createWidget>

export class Draw {
    #ss

    constructor() {
        this.#ss = new ScreenScale()
    }

    label(x: number, y: number, w: number, h: number, text: string): Widget {
        x = this.#ss.x(x)
        y = this.#ss.y(y)
        w = this.#ss.x(w)
        h = this.#ss.y(h)

        const label = hmUI.createWidget(hmUI.widget.TEXT, {
            x: x, y: y, w: w, h: h,
            text: text,
            color: 0xffffff,
            text_size: px(36),
            align_h: hmUI.align.CENTER_H, // TODO: are these 2 not the default?
            align_v: hmUI.align.CENTER_V,
        })

        return label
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
