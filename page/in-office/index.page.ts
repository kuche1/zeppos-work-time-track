// TODO: implement this

// import * as hmUI from "@zos/ui"
// import { px } from "@zos/utils"
// import { ScreenScale } from "../../utils/screen_scale"
// import { localStorage } from "@zos/storage"
import { replace } from '@zos/router'
import { Draw } from '../../utils/draw/draw'

let timer: number | undefined

Page({
    build() {
        const draw = new Draw()

        draw.label(0.1, 0.1, 0.8, 0.1, 'In Office')

        const label = draw.label(0.1, 0.25, 0.8, 0.1, 'Yay In Office')

        draw.button(0.1, 0.5, 0.8, 0.4, 'Go Out', () => {
            replace({ url: 'page/on-break/index.page' })
        })

        timer = setInterval(
            () => {
                const now = Date.now() // 1_000 = 1sec
                label.set_text(now)
            },
            1_000,
        )

        //         // localStorage.clear();
        //         localStorage.setItem("last-office-enter", Date.now())
        // 
        //         const ss = new ScreenScale()
        // 
        //         const w = ss.x(0.8)
        //         const h = ss.y(0.2)
        // 
        //         const x = (ss.x(1.0) - w) / 2
        //         const y = (ss.y(1.0) - h) / 2
        // 
        //         const label = hmUI.createWidget(hmUI.widget.TEXT, {
        //             x: x, y: y, w: w, h: h,
        //             text: "Yay In Office",
        //             color: 0xffffff,
        //             text_size: px(36),
        //             align_h: hmUI.align.CENTER_H,
        //             align_v: hmUI.align.CENTER_V,
        //         })
        // 
        //         timer = setInterval(
        //             () => {
        //                 const now_num = Date.now() // 1_000 = 1sec
        //                 const now_str = String(now_num)
        // 
        //                 // this does not work if the passed value is a number
        //                 // rather than a str
        //                 label.setProperty(hmUI.prop.TEXT, now_str)
        //             },
        //             1_000,
        //         )
    },

    onDestroy() {
        clearInterval(timer)
    }
})
