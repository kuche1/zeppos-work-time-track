import * as hmUI from '@zos/ui';
import { TEXT_SIZE } from './define';
const COLOR_HIGHLIGHT_ON = 0x00ff00; // green
const COLOR_HIGHLIGHT_OFF = 0xffffff; // white
export class Label {
    #hm_ui_widget;
    constructor(x, w, y, h, text, align_x) {
        let ah;
        switch (align_x) {
            case 'center':
                ah = hmUI.align.CENTER_H;
                break;
            case 'left':
                ah = hmUI.align.LEFT;
                break;
            case 'right':
                ah = hmUI.align.RIGHT;
                break;
            default:
                align_x;
        }
        this.#hm_ui_widget = hmUI.createWidget(hmUI.widget.TEXT, {
            x: x, y: y, w: w, h: h,
            text: text,
            color: COLOR_HIGHLIGHT_OFF,
            text_size: TEXT_SIZE,
            align_h: ah,
            align_v: hmUI.align.CENTER_V,
        });
    }
    set_text(text) {
        const text_cooked = text.toString();
        // this works with:
        // - string
        // this does not work with: 
        // - number
        this.#hm_ui_widget.setProperty(hmUI.prop.TEXT, text_cooked);
    }
    set_highligt(on_or_off) {
        if (on_or_off) {
            this.#hm_ui_widget.setProperty(hmUI.prop.COLOR, COLOR_HIGHLIGHT_ON);
        }
        else {
            this.#hm_ui_widget.setProperty(hmUI.prop.COLOR, COLOR_HIGHLIGHT_OFF);
        }
    }
}
