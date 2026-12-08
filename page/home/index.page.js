import { Draw } from '../../utils/draw/draw';
Page({
    build() {
        const draw = new Draw();
        draw.label(0, 0.5, 0.15, 0.20, 'Time in office: ');
        draw.label(0, 0.5, 0.20, 0.25, 'Time outside office: ');
        draw.label(0, 0.5, 0.25, 0.30, 'Time left to waste: ');
    },
});
