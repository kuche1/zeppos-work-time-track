// import * as hmUI from "@zos/ui";
// import { px } from "@zos/utils";
// import { ScreenScale } from "../../utils/screen_scale";
// import { KEY_EVENT_CLICK, KEY_SELECT, offKey, onKey } from "@zos/interaction";
// import { log as Logger } from "@zos/utils";
// import { KEY_BACK, KEY_HOME, KEY_UP, KEY_DOWN, KEY_SHORTCUT } from "@zos/interaction";
import { replace } from '@zos/router';
import { Draw } from '../../../utils/draw/draw';
// const logger = Logger.getLogger("before-work-day-start");
Page({
    // state: {
    //   text: 'heeeeloooooo'
    // },
    onInit() {
    },
    build() {
        const draw = new Draw();
        draw.label(0.1, 0.1, 0.8, 0.1, 'Travelling to Office');
        draw.button(0.1, 0.4, 0.8, 0.2, 'Start Work Day', () => {
            // TODO: vibrate (?)
            replace({ url: 'page/in-office/index.page' });
        });
        //     const ss = new ScreenScale();
        // 
        //     const button_w = ss.x(0.8);
        //     const button_h = ss.y(0.2);
        // 
        //     const space_x = (ss.x(1.0) - button_w) / 2;
        //     const space_y = (ss.y(1.0) - button_h) / 2;
        // 
        //     hmUI.createWidget(hmUI.widget.BUTTON, {
        //       x: space_x,
        //       y: space_y,
        //       w: button_w,
        //       h: button_h,
        //       normal_color: 0x333333,
        //       press_color: 0x666666,
        //       text: "Start Work Day",
        //       text_size: px(36),
        //       click_func: () => {
        //         // TODO: also emit a vibration (?)
        //         replace({ url: "page/in-office/index.page" });
        //       },
        //     });
        //     onKey({
        //       callback: (key, keyEvent) => {
        //         // logger.debug(`BACK=${KEY_BACK} SELECT=${KEY_SELECT} HOME=${KEY_HOME} UP=${KEY_UP} DOWN=${KEY_DOWN} SHORTCUT=${KEY_SHORTCUT}`);
        //         // logger.debug("pressed (" + key + ") with (" + keyEvent + ")");
        // 
        //         // TODO: verify that this indeed is the correct physical key on the watch
        //         // in the simulator this corresponds to pressing enter
        //         if (key === KEY_SELECT && keyEvent === KEY_EVENT_CLICK) {
        //           button.setProperty(hmUI.prop.TEXT, "Clicked");
        //           return true; // do not invoke the default action for that key
        //         }
        // 
        //         return false; // invoke the default action for that key
        //       },
        //     });
    },
    onDestroy() {
        // offKey();
    },
});
