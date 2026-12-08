import { replace } from '@zos/router';
import { Draw } from '../../utils/draw/draw';
Page({
    build() {
        const draw = new Draw();
        draw.label(0.1, 0.1, 0.8, 0.1, 'On Break');
        draw.button(0.1, 0.5, 0.4, 0.4, 'Finish Work Day', () => {
            // TODO
        });
        draw.button(0.6, 0.5, 0.4, 0.4, 'Go Back to Office', () => {
            replace({ url: 'page/in-office/index.page' });
        });
    },
});
