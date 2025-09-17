# Develop
Run `npm run customstart`. By default it will run the 4iplatform english version. 
To run oeeasy add the flag `-- --oeeasy`;
To switch languages add the flag `-- --lang={lang}`. Current options: `es || pt`. 
The script to run the spanish version should be like this `npm run customstart -- --oeeasy --lang=es`

# Deploy
The files to deploy should go to the `published-website` folder.
The updates can be partial or total.
#### Complete update 
Run `npm run release` to update the whole site.
#### Partial update
Run `npm run buildsite4i` or `npm run buildsiteoeeasy` to update every language for the selected website
Run any of the `build{site}{lang}` scripts to update only a language for the selected site. Example: `npm run buildoeeasypt` will only update the portuguese version of the oeeasy site.


# Steps to build  - DEPRECATED

1-Go to src/index.html, comment the test section and uncomment the language you want to build
2-Go to /stencil.config.ts and uncomment the corresponding output target
2.1-Go to /src/app-root.tsx and uncomment the correct language settings. BOTH ON PROPS AND ROUTES
3-Run: stencil build --prerender
4-Cut and paste all files and folders from www/{lang}/{lang} to www/{lang}. Replace if needed.
5-Delete the assets folder if there are no new files. If there are new assets cut the assets folder from www/{lang} to www

6-Repeat from 1 to 5 for the next language.
7-Use the following general expression to delete all the texts containing ?v=******** from all the generated html files inside www: 
    \?v=[0-9, a-z][0-9, a-z][0-9, a-z][0-9, a-z][0-9, a-z][0-9, a-z][0-9, a-z][0-9, a-z][0-9, a-z][0-9, a-z]


# Steps to convert images to webp

1- cd ./src
2- cwebp.exe -q {number} assets/{filename}.{fileformat} -o assets/{newfilename}.webp

example : cwebp.exe -q 50 assets/Landing-Infografia-ES.png -o assets/Landing-Infografia-ES.webp
note: by changing the -q param you can get a better or lower quality of the output
