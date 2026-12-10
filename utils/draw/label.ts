import * as hmUI from '@zos/ui'
import { TEXT_SIZE } from './define'

export class Label {
    #hm_ui_widget

    constructor(x: number, w: number, y: number, h: number, text: string, align_x: 'center' | 'left' | 'right') {
        let ah

        switch (align_x) {
            case 'center':
                ah = hmUI.align.CENTER_H
                break
            case 'left':
                ah = hmUI.align.LEFT
                break
            case 'right':
                ah = hmUI.align.RIGHT
                break
            default:
                align_x satisfies never
        }

        this.#hm_ui_widget = hmUI.createWidget(hmUI.widget.TEXT, {
            x: x, y: y, w: w, h: h,
            text: text,
            color: 0xffffff, // TODO: is this stylish enough?
            text_size: TEXT_SIZE,
            align_h: ah,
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