const fs = require("fs");


function copyFiles() {
        fs.copyFileSync("staticwebapp.config.json", "published-website/staticwebapp.config.json");
}

copyFiles();
