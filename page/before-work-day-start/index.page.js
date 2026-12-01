import * as hmUI from "@zos/ui";
import { px } from "@zos/utils";
import { ScreenScale } from "../../utils/screen_scale";
Page({
    // state: {
    //   text: 'heeeeloooooo'
    // },
    onInit() {
    },
    build() {
        const ss = new ScreenScale();
        const button_w = ss.x(0.8);
        const button_h = ss.y(0.2);
        const space_x = (ss.x(1.0) - button_w) / 2;
        const space_y = (ss.y(1.0) - button_h) / 2;
        const button = hmUI.createWidget(hmUI.widget.BUTTON, {
            x: space_x,
            y: space_y,
            w: button_w,
            h: button_h,
            radius: px(16),
            normal_color: 0x333333,
            press_color: 0x666666,
            text: "Start work",
            text_size: px(36),
            click_func: () => {
                button.setProperty(hmUI.prop.TEXT, "Started!");
            },
        });
    },
    onDestroy() {
    },
});
