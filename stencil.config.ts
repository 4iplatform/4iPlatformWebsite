import { Config } from '@stencil/core';

// https://stenciljs.com/docs/config

export const config: Config = {
  namespace: '_4iplatform',
  // namespace: '_oeeasy',
  globalStyle: 'src/global/app.css',
  globalScript: 'src/global/app.ts',
  taskQueue: 'async',
  // enableCache : false,
  hashFileNames: false,
  outputTargets: [

    // {
    //   type: 'www',
    //   // comment the following line to disable service workers in production
    //   serviceWorker: null,
    //   baseUrl: 'https://4iplatform.com/',
    //   prerenderConfig: './prerender.config.ts',
    //   // appDir: 'www/en',
    //   // buildDir: 'www/en/build',
    //   // empty: false

    //   dir: 'www/en',
    //   indexHtml: 'index.html',
    //   copy: [
    //     { src: 'docs/en', dest: 'docs' }
    //   ]
    // }
    // ,


    // {
    //   type: 'www',
    //   serviceWorker: null,
    //   baseUrl: 'https://4iplatform.com/',
    //   indexHtml: 'index.html',
    //   dir: 'www/es',
    //   copy: [
    //     { src: 'docs/es', dest: 'docs' }
    //   ]
    // }


        {
      type: 'www',
      // comment the following line to disable service workers in production
      serviceWorker: null,
      baseUrl: 'https://4iplatform.com/',
      prerenderConfig: './prerender.config.ts',
      dir: 'www',
      indexHtml: 'index.en.html',
      copy: [
        { src: 'docs/en', dest: 'docs' }
      ]
    }



    // OEEASY
    // {
    //   type: 'www',
    //   serviceWorker: null,
    //   baseUrl: 'https://4iplatform.com/',
    //   indexHtml: 'index.html',
    //   prerenderConfig: './prerender.config.ts',
    //   dir: 'www/oeeasy',
    // }

    // {
    //   type: 'www',
    //   // comment the following line to disable service workers in production
    //   serviceWorker: null,
    //   baseUrl: 'https://4iplatform.com/',
    //   indexHtml: 'index.html',
    //   prerenderConfig: './prerender.config.ts',
    //   dir: 'www/es/oeeasy',
    // }


    // {
    //   type: 'www',
    //   // comment the following line to disable service workers in production
    //   serviceWorker: null,

    //   baseUrl: 'https://4iplatform.com/',

    //   indexHtml: 'index.html',
    //   prerenderConfig: './prerender.config.ts',
    //   // appDir: './',
    //   // buildDir: './build',
    //   // // empty: false
    //   dir: 'www',
    // }
    
  ],
};
