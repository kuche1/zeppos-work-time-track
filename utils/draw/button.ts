import * as hmUI from '@zos/ui'
import { TEXT_SIZE } from './define'

const HOLD_MS = 2_200

export class Button {
    #hm_ui_widget
    #ai_hold_timer: number | undefined
    #ai_progress_timer: number | undefined

    constructor(x: number, w: number, y: number, h: number, text: string, on_click: () => void) {
        // TODO: why not make it vibrate as well
        this.#hm_ui_widget = hmUI.createWidget(hmUI.widget.BUTTON, {
            x: x, y: y, w: w, h: h,
            normal_color: 0x333333, // TODO: make this more stylish
            press_color: 0x666666,
            text: text,
            text_size: TEXT_SIZE,
        })

        // ai-generated code // TODO: rewrite?
        {
            // `on_click` is executed only if the button is held for `HOLD_MS`

            const set_text = (t: string): void => {
                this.#hm_ui_widget.setProperty(hmUI.prop.TEXT, t)
            }

            const cancel = (): void => {
                if (this.#ai_hold_timer !== undefined) clearTimeout(this.#ai_hold_timer)
                if (this.#ai_progress_timer !== undefined) clearInterval(this.#ai_progress_timer)
                this.#ai_hold_timer = undefined
                this.#ai_progress_timer = undefined
                set_text(text)
            }

            this.#hm_ui_widget.addEventListener(hmUI.event.CLICK_DOWN, () => {
                cancel()

                // show the remaining hold time on the button
                const start_ms = Date.now()
                set_text(`${text} (${(HOLD_MS / 1_000).toFixed(1)})`)
                this.#ai_progress_timer = setInterval(() => {
                    const remaining_s = Math.max(0, HOLD_MS - (Date.now() - start_ms)) / 1_000
                    set_text(`${text} (${remaining_s.toFixed(1)})`)
                }, 100)

                this.#ai_hold_timer = setTimeout(() => {
                    cancel()
                    on_click()
                }, HOLD_MS)
            })
            this.#hm_ui_widget.addEventListener(hmUI.event.CLICK_UP, cancel)
            this.#hm_ui_widget.addEventListener(hmUI.event.MOVE_OUT, cancel)
        }
    }

    hide(): void {
        this.#hm_ui_widget.setProperty(hmUI.prop.VISIBLE, false)
    }

    show(): void {
        this.#hm_ui_widget.setProperty(hmUI.prop.VISIBLE, true)
    }
}
