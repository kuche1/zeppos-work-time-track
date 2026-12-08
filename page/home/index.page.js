import { Draw } from '../../utils/draw/draw';
Page({
    build() {
        const draw = new Draw();
        draw.label(0, 1, 0.1, 0.2, 'test123');
    },
});
