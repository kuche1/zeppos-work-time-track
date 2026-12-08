import * as hmUI from '@zos/ui'
import { px } from '@zos/utils'

export class Button {
    #hm_ui_widget

    constructor(x: number, w: number, y: number, h: number, text: string, on_click: () => void) {
        this.#hm_ui_widget = hmUI.createWidget(hmUI.widget.BUTTON, {
            x: x, y: y, w: w, h: h,
            normal_color: 0x333333, // TODO: make this more stylish
            press_color: 0x666666,
            text: text,
            text_size: px(36),
            click_func: on_click,
        })
    }

    hide(): void {
        this.#hm_ui_widget.setProperty(hmUI.prop.VISIBLE, false)
    }

    show(): void {
        this.#hm_ui_widget.setProperty(hmUI.prop.VISIBLE, true)
    }
}
