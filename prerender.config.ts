import { PrerenderConfig } from '@stencil/core';
export const config: PrerenderConfig = {
    hydrateOptions(url) {
        return {
            addModulePreloads: true,
            // resourcesUrl: url.pathname
        };
    },

    staticSite: true,
    // trailingSlash: true,
    // afterSerializeTemplate(html) {
    //     /*
    //     \?/?v=[1-9, a-z][1-9, a-z][1-9, a-z][1-9, a-z][1-9, a-z][1-9, a-z][1-9, a-z][1-9, a-z][1-9, a-z][1-9, a-z]
    //  \?v=[0-9, a-z][0-9, a-z][0-9, a-z][0-9, a-z][0-9, a-z][0-9, a-z][0-9, a-z][0-9, a-z][0-9, a-z][0-9, a-z]
    //     */
    //     var patt1 = /\?v=[1-9, a-z][1-9, a-z][1-9, a-z][1-9, a-z][1-9, a-z][1-9, a-z][1-9, a-z][1-9, a-z][1-9, a-z][1-9, a-z]/g
    //     // var patt2 = /\?v=/g
    //     let reg = new RegExp(patt1)
    //     let match = html.matchAll(reg);//.return("");

    //     for (let re in match) {
    //         html.replace("?v=", "");
    //     }
    //     return html;
    // }
    // entryUrls: ['en'],
    // filePath(url, filePath) {

    //     return filePath;
    // }
}