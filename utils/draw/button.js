import * as hmUI from '@zos/ui';
import { px } from '@zos/utils';
export class Button {
    #hm_ui_widget;
    constructor(x, w, y, h, text, on_click) {
        // TODO: make it so that `on_click` is executed if the button is being held
        // also, why not make it vibrate as well
        this.#hm_ui_widget = hmUI.createWidget(hmUI.widget.BUTTON, {
            x: x, y: y, w: w, h: h,
            normal_color: 0x333333, // TODO: make this more stylish
            press_color: 0x666666,
            text: text,
            text_size: px(36),
            click_func: on_click,
        });
    }
    hide() {
        this.#hm_ui_widget.setProperty(hmUI.prop.VISIBLE, false);
    }
    show() {
        this.#hm_ui_widget.setProperty(hmUI.prop.VISIBLE, true);
    }
}
