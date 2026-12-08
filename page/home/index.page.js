import { Draw } from '../../utils/draw/draw';
Page({
    build() {
        const draw = new Draw();
        draw.label(0, 0.5, 0.15, 0.20, 'Work:', 'right');
        draw.label(0, 0.5, 0.20, 0.25, 'Eat:', 'right');
        draw.label(0, 0.5, 0.25, 0.30, 'Total:', 'right');
        const lbl_work = draw.label(0.5, 1, 0.15, 0.20, '', 'left');
        const lbl_eat = draw.label(0.5, 1, 0.20, 0.25, '', 'left');
        const lbl_total = draw.label(0.5, 1, 0.25, 0.30, '', 'left');
        lbl_work.set_text('12.34');
        lbl_eat.set_text('66.99');
        lbl_total.set_text(54.32);
        draw.button(0.05, 0.95, 0.35, 0.95, 'asdfgh', () => { });
    },
});
