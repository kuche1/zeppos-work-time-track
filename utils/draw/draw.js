import { ScreenScale } from '../screen_scale';
import { Label } from './label';
import { Button } from './button';
export class Draw {
    #ss;
    constructor() {
        this.#ss = new ScreenScale();
    }
    label(x_from, x_to, y_from, y_to, text, align_x = 'center') {
        x_from = this.#ss.x(x_from);
        x_to = this.#ss.x(x_to);
        y_from = this.#ss.y(y_from);
        y_to = this.#ss.y(y_to);
        const x = x_from;
        const w = x_to - x_from;
        const y = y_from;
        const h = y_to - y_from;
        return new Label(x, w, y, h, text, align_x);
    }
    button(x_from, x_to, y_from, y_to, text, on_click) {
        x_from = this.#ss.x(x_from);
        x_to = this.#ss.x(x_to);
        y_from = this.#ss.y(y_from);
        y_to = this.#ss.y(y_to);
        const x = x_from;
        const w = x_to - x_from;
        const y = y_from;
        const h = y_to - y_from;
        return new Button(x, w, y, h, text, on_click);
    }
}
