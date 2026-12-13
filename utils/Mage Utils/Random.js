export default function randomInt(min, max) {
    return Math.floor(Math.random() * (max + 1 - min) + min)
}

export function arrRandom(arr) {
    return arr[randomInt(0, arr.length - 1)]
}

export function randomName() {
    return arrRandom(["Ivory", "Harmony", "Celeste", "Lilith", "Clary", "Ramona", "Iris", "Eva", "May", "Ella"])
}

export function chain(chance) {
    let amount= 0;
    while (true) {
        if (randomInt(1, chance) === 1) {
            amount ++;
        } else {
            return amount
        };
    };
};

export function randomRGB() {
    const response = {
        R: randomInt(0, 255),
        G: randomInt(0, 255),
        B: randomInt(0, 255),
    };
    return response;
};

export function randomHex() {
    return '#' + Object.values(randomRGB()).map(x => x.toString(16).padStart(2, '0')).join('');
};

export function objRandom(obj) {
	let key = arrRandom(Object.keys(obj));
	return [key, obj[key]];
};

export function randomDecimal(min,max,decimals) {
	return Math.floor((Math.random() * (max + 1 - min) + min) * 10**decimals)/10**decimals;
};