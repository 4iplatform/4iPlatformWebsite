import { Config } from '@stencil/core';
import { CopyTask } from '@stencil/core/internal';

// https://stenciljs.com/docs/config
let namespace = '_4iplatform';
let sourceIndex = "src/index";

const args : any = getArgs();

let language = "en";
let dir = "www";
let baseIndex = "index.html";
if(args.release){
  dir = "published-website";
  baseIndex = 'index.do-not-use.html';
}
if(args.lang && args.lang != "en"){
  language = args.lang;
  dir += `/${language}`;
}
let copy: CopyTask[] | undefined = undefined;
if(args.oeeasy){
  namespace = '_oeeasy';
  sourceIndex += ".oeeasy";
  dir += "/oeeasy"
}else{
copy = [
  { src: `docs/${language}`, dest: 'docs' }
]
}
sourceIndex += `.${language}.html`;
console.log(dir,sourceIndex)
export const config: Config = {
  namespace: namespace,
  globalStyle: 'src/global/app.css',
  globalScript: 'src/global/app.ts',
  taskQueue: 'async',
  srcIndexHtml: sourceIndex,
  hashFileNames: false,
  outputTargets: [
    {
      type: 'www',
      // comment the following line to disable service workers in production
      serviceWorker: null,
      baseUrl: 'https://4iplatform.com/',
      prerenderConfig: './prerender.config.ts',
      dir: dir,
      indexHtml: baseIndex,
      empty: false
      ,copy: copy
    }
  ],
};


function getArgs () {
  const args = {};
  process.argv
      .slice(2, process.argv.length)
      .forEach( arg => {
      // long arg
      if (arg.slice(0,2) === '--') {
          const longArg = arg.split('=');
          const longArgFlag = longArg[0].slice(2,longArg[0].length);
          const longArgValue = longArg.length > 1 ? longArg[1] : true;
          args[longArgFlag] = longArgValue;
      }
      // flags
      else if (arg[0] === '-') {
          const flags = arg.slice(1,arg.length).split('');
          flags.forEach(flag => {
          args[flag] = true;
          });
      }
  });
  return args;
}