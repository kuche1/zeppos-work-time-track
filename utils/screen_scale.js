import { getDeviceInfo } from '@zos/device';
export class ScreenScale {
    #device_width;
    #device_height;
    constructor() {
        const { width, height } = getDeviceInfo();
        this.#device_width = width;
        this.#device_height = height;
        // for simplicity's sake, let's not pass this to the
        // constructor and assume it is true, we can revert
        // this change later if we see fit
        //
        // hmUI.setStatusBarVisible(top_bar_visible);
        // if (top_bar_visible) {
        //     // add the size of the top bar
        //     // this value has been eyeballed for the `bip max`
        //     this.#cursor_y += px(80);
        // }
    }
    // `ratio` needs to be between 0.0 and 1.0
    x(ratio) {
        return ratio * this.#device_width;
    }
    y(ratio) {
        return ratio * this.#device_height;
    }
}
