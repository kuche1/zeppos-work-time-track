import * as hmUI from '@zos/ui'
import { px } from '@zos/utils'

export class Label {
    #hm_ui_widget

    constructor(x: number, w: number, y: number, h: number, text: string) {
        this.#hm_ui_widget = hmUI.createWidget(hmUI.widget.TEXT, {
            x: x, y: y, w: w, h: h,
            text: text,
            color: 0xffffff, // TODO: is this stylish enough?
            text_size: px(36),
            align_h: hmUI.align.CENTER_H,
            align_v: hmUI.align.CENTER_V,
        })
    }

    set_text(text: string | number): void {
        const text_cooked = text.toString()

        // this works with:
        // - string
        // this does not work with: 
        // - number
        this.#hm_ui_widget.setProperty(hmUI.prop.TEXT, text_cooked)
    }
}