import { Draw } from '../../utils/draw/draw';
Page({
    build() {
        const draw = new Draw();
        draw.label(0.1, 0.9, 0.1, 0.4, 'test123');
    },
});
