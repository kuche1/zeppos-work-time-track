import { Draw } from '../../utils/draw/draw'
import { TimeTracker } from './time_tracker'
import { setScrollLock } from '@zos/page'

let time_tracker: TimeTracker | undefined

Page({
    build() {
        setScrollLock({ lock: true }) // disable scrolling
        const draw = new Draw()
        time_tracker = new TimeTracker(draw)
    },

    onDestroy() {
        time_tracker?.on_destroy()
    },
})
