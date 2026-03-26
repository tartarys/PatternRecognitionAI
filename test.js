const testImages = [
    [
        [0, 0, 0, 0, 0],
        [0, 1, 0, 1, 0],
        [0, 0, 0, 0, 0],
        [1, 0, 0, 0, 1],
        [0, 1, 1, 1, 0],
    ],
    [
        [0, 0, 0, 0, 0],
        [0, 0.8, 0, 0.9, 0],
        [0, 0, 0, 0, 0],
        [0.9, 0, 0, 0, 0.8],
        [0, 0.9, 0.9, 0.8, 0],
    ],
];

const variance = 0.05;

const contextMap = new Map();

function getNeighbors(image, x, y) {
    const up = x - 1 >= 0 ? image[x - 1][y] : null;
    const right = y + 1 < image[0].length ? image[x][y + 1] : null;
    const down = x + 1 < image.length ? image[x + 1][y] : null;
    const left = y - 1 >= 0 ? image[x][y - 1] : null;

    return [ up, right, down, left ];
}

function addPattern(pattern, mean) {
    if (contextMap.get(pattern) === undefined) {
        contextMap.set(pattern, [mean]);
    } else {
        contextMap.get(pattern).push(mean);
    }
}

function getMean(arr) {
    const res = arr.reduce((a, n) => a + n);
    return res / arr.length;
}

for (let k = 0; k < testImages.length; k++) {
    for (let i = 0; i < testImages[k].length; i++) {
        for (let j = 0; j < testImages[k][0].length; j++) {
            const pattern = getNeighbors(testImages[k], i, j);
            addPattern(pattern.join(","), testImages[k][i][j]);
        }
    }
}

for (const [key, value] of contextMap) {
    contextMap.set(key, getMean(value));
}

const newImage = Array.from({ length: 5}, () => Array.from({ length: 5 }, () => null));

function generatePixel(x, y, pixel) {
    newImage[x][y] = pixel;
    const neighbors = getNeighbors(newImage, x, y);
    let offset = 0;
    for (const [key, value] of contextMap) {
        if (value < pixel + offset && value > pixel - offset) {
            for (let i = 0; i < key.length; i++) {
                if (neighbors[i] === null) {
                    switch (i) {
                        case 0:
                            newImage[x - 1][y] = x - 1 >= 0 ? key[i] : null;
                            break;
                        case 1:
                            newImage[x][y + 1] = y + 1 < image[0].length ? key[i] : null;
                            break;
                        case 2:
                            newImage[x + 1][y] = x + 1 < image.length ? key[i] : null;
                            break;
                        case 3:
                            newImage[x][y - 1] = y - 1 >= 0 ? key[i] : null;
                            break;
                        default:
                            throw("Too many neighborsss");
                    }
                }
            }
        }
    }
}

console.log(newImage);