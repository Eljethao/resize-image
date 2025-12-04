const path = require('path');

function combineWithDirectory(fileName, directory) {
    const dirName = path.dirname(fileName) === '.' ? '' : path.dirname(fileName);
    const baseName = path.basename(fileName);

    if (directory.match(/^\.\.?\//) || directory.match(/^\.\.?$/)) {
        return path.join(dirName, directory, baseName);
    } else {
        return path.join(directory, baseName);
    }
}

const configDirectory = "resized/small";

console.log("Root file:", combineWithDirectory("test.jpg", configDirectory));
console.log("Nested file:", combineWithDirectory("images/test.jpg", configDirectory));
