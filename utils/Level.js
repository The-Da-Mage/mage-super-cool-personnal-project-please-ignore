import randomInt from "./Mage Utils/Random.js";

export default class Level {
	drawBackground(bgSprite) {
		add([
			sprite(bgSprite),
			fixed(),
			scale(4)
		]);
	};
	drawMapLayout(layout, mapping) {
		const layerSettings = {
			tileWidth: 16,
			tileHeight: 12,
			tiles: mapping
		};
		this.map = [];
		for (const layer of layout) {
			this.map.push(addLevel(layer, layerSettings));
		};
		for (const layer of this.map) {
			layer.use(scale(4));
		};
	};
	drawWaves(type, anim) {
		let offset = -100;
		const waves = [];
		for (let i = 0; i < 21; i++) {
			waves.push(add([sprite(type, { anim }), pos(offset, 600), scale(4), fixed()]));
			offset += 64;
		};
		return waves;
	};
	alternateWaves(waves) {
		setInterval(() => {
			for (let wave of waves) {
				if (wave.curAnim() === "wave") {
					wave.play("wave-reversed");
				} else {
					wave.play("wave");
				};
			};
		},
			randomInt(1000, 10000));
	};
};