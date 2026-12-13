import kaboom from "./libs/kaboom.mjs";
import { load } from "./utils/loader.js";
import { uiManager } from "./utils/UIManager.js";
import Level from "./utils/Level.js";
import { lvl1Mappings, level1Layout } from "./content/level 1/layout.js"
import { Player } from "./entities/Player.js";
import attachCamera from "./utils/Camera.js";
import { level1Config } from "./content/level 1/config.js";
import { lvl2Layout, lvl2Mappings } from "./content/level 2/layout.js";
import { level2Config } from "./content/level 2/config.js";
import { lvl3Layout, lvl3Mappings } from "./content/level 3/layout.js";
import { level3Config } from "./content/level 3/config.js";
import { Spiders } from "./entities/Spiders.js";
import { Projectile } from "./entities/Projectiles.js";
import { Axes } from "./entities/Axes.js";
import { Bird } from "./entities/Bird.js";

kaboom({
	width: 1280,
	height: 720,
	letterbox: true,
});

load.assets();
load.fonts();
load.sounds();

const scenes = {
	menu: () => {
		uiManager.displayMainMenu();
	},
	controls: () => {
		uiManager.displayControls();
	},
	1: () => {
		setGravity(level1Config.gravity);
		const level1 = new Level();
		level1.drawBackground("forest-background");
		level1.drawMapLayout(level1Layout, lvl1Mappings);
		const player = new Player(level1Config.playerStartPosX, level1Config.playerStartPosY, level1Config.playerSpeed, level1Config.jumpPower, 3, 1, false);

		const spiders = new Spiders(
			level1Config.spiderPositions.map(spiderPos => spiderPos()),
			level1Config.spiderAmplitudes,
			level1Config.spiderSpeeds,
			level1Config.spiderType
		);
		const fish = new Projectile(
			level1Config.fishPositions.map(pos => pos()),
			level1Config.fishAmplitudes,
			"fish"
		);
		fish.setMovement();
		spiders.setMovement();
		spiders.enablePassthrough();
		player.enableDying();

		attachCamera(player.gameObj, 0, 200);
		const waves = level1.drawWaves("water", "wave");
		level1.alternateWaves(waves);
		player.update();
		player.enablePassthrough();
		player.enableCoinPickup();
		uiManager.displayCoinCount();
		uiManager.displayLivesCount();
		player.updateCoinCount(uiManager.coinCountUI);
		player.updateLives(uiManager.livesCountUI);

	},
	2: () => {
		setGravity(level2Config.gravity);
		const level2 = new Level();
		level2.drawBackground("castle-background");
		level2.drawMapLayout(lvl2Layout, lvl2Mappings);
		const player = new Player(level2Config.playerStartPosX, level2Config.playerStartPosY, level2Config.playerSpeed, level2Config.jumpPower, level2Config.lives, 2, false);

		const spiders = new Spiders(
			level2Config.spiderPositions.map(spiderPos => spiderPos()),
			level2Config.spiderAmplitudes,
			level2Config.spiderSpeeds,
			level2Config.spiderType
		);
		const fire = new Projectile(
			level2Config.flamePositions.map(pos => pos()),
			level2Config.flameAmplitudes,
			"flame"
		);
		fire.setMovement();
		spiders.setMovement();
		spiders.enablePassthrough();
		const axes = new Axes(
			level2Config.axesPositions.map(vector => vector()),
			level2Config.axesSwingTimes
		);
		axes.setMovement();
		player.enableDying();

		attachCamera(player.gameObj, 0, 200);
		const waves = level2.drawWaves("lava", "wave-reversed");
		level2.alternateWaves(waves);
		player.update();
		player.enablePassthrough();
		player.enableCoinPickup();
		uiManager.displayCoinCount();
		uiManager.displayLivesCount();
		player.updateCoinCount(uiManager.coinCountUI);
		player.updateLives(uiManager.livesCountUI);
	},
	3: () => {
		setGravity(level3Config.gravity);
		const level3 = new Level();
		level3.drawBackground("sky-0");
		level3.drawBackground("sky-1");
		level3.drawBackground("sky-2");
		level3.drawMapLayout(lvl3Layout, lvl3Mappings);
		const player = new Player(level3Config.playerStartPosX, level3Config.playerStartPosY, level3Config.playerSpeed, level3Config.jumpPower, level3Config.lives, 3, true);
		const birds = new Bird(
			level3Config.birdPositions.map(vector => vector()),
			level3Config.birdRanges
		);
		birds.setMovement();
		player.enableDying();
		attachCamera(player.gameObj, 0, 200);
		const waves = level3.drawWaves("cloud", "wave-reversed");
		level3.alternateWaves(waves);
		player.update();
		player.enablePassthrough();
		player.enableCoinPickup();
		uiManager.displayCoinCount();
		uiManager.displayLivesCount();
		player.updateCoinCount(uiManager.coinCountUI);
		player.updateLives(uiManager.livesCountUI);


	},
	gameover: () => {
		uiManager.displayGameOverScreen();
	},
	end: () => {
		uiManager.displayEndGameScreen();
	}
};

for (const key in scenes) {
	scene(key, scenes[key]);
};

go("menu");
// go("3");