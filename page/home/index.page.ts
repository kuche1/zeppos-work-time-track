import { Draw } from '../../utils/draw/draw'
import { TimeTracker } from './time_tracker'
import { setScrollLock } from '@zos/page'

let time_tracker: TimeTracker | undefined
let timer: number | undefined

Page({
    build() {
        // disable scrolling
        setScrollLock({ lock: true })

        const draw = new Draw()

        time_tracker = new TimeTracker(draw)

        // TODO: make this a method of `time_tracker`, we could crean it in `on_destroy` too
        timer = setInterval(() => { time_tracker?.tick() }, 1_000)
        // claude told me that in JS a funmction that has not yet returned
        // cannot get interrupted by setInterval's callback
    },

    onDestroy() {
        time_tracker?.on_destroy()
        if (timer !== undefined) clearInterval(timer)
    },
})
