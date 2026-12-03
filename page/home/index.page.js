import { replace } from '@zos/router';
// import { log as Logger } from "@zos/utils";
// const logger = Logger.getLogger("home");
Page({
    onInit() {
        // logger.debug("page onInit invoked");
    },
    build() {
        // logger.debug("page build invoked");
        replace({ url: 'page/before-work-day-start/index.page' });
    },
    onDestroy() {
        // logger.debug("page onDestroy invoked");
    },
});
