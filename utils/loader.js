export const load = {
	fonts: () => {
		loadFont("Round", "./assets/Round9x13.ttf");
	},
	assets: () => {
		loadSprite("forest-background", "./assets/Forest_Background_0.png");
		loadSprite("logo", "./assets/Logo.png");
		loadSprite("arrow-left", "./assets/Arrow_Left_Key_Dark.png");
		loadSprite("arrow-up", "./assets/Arrow_Up_Key_Dark.png");
		loadSprite("arrow-right", "./assets/Arrow_Right_Key_Dark.png");
		loadSprite("arrow-down", "./assets/Arrow_Down_Key_Dark.png");
		loadSprite("space-key", "./assets/Space_Key_Dark.png");
		loadSprite("grass-tileset", "./assets/Grass_Tileset.png", {
			sliceX: 3,
			sliceY: 4,
			anims: {
				tm: 1,
				tr: 2,
				ml: 3,
				mm: 4,
				mr: 5,
				"ml-2": 6,
				"mm-2": 7,
				"mr-2": 8,
				bl: 9,
				bm: 10,
				br: 11
			}
		});
		loadSprite("grass-oneway-tileset", "./assets/Grass_Oneway.png", {
			sliceX: 3,
			sliceY: 4,
			anims: {
				tl: 0,
				tm: 1,
				tr: 2,
				ml: 3,
				mm: 4,
				mr: 5,
				"ml-2": 6,
				"mm-2": 7,
				"mr-2": 8,
				bl: 9,
				bm: 10,
				br: 11
			}
		});
		loadSprite("bridge", "./assets/Bridge.png");
		loadSprite("coin", "./assets/Coin.png");
		loadSprite("water", "./assets/Water.png", {
			sliceX: 8,
			sliceY: 1,
			anims: {
				wave: {
					from: 0,
					to: 7,
					speed: 16,
					loop: true
				},
				"wave-reversed": {
					from: 7,
					to: 0,
					speed: 16,
					loop: true
				}
			}
		});
		loadSprite("player", "./assets/Player.png", {
			sliceX: 4,
			sliceY: 6,
			anims: {
				"idle": {
					from: 0,
					to: 3,
					loop: true
				},
				"run": {
					from: 4,
					to: 7,
					loop: true
				},
				"jump-up": 8,
				"jump-down": 9
			}
		});
		loadSprite("coin-icon", "./assets/Coins_Ui.png");
		loadSprite("star-icon", "./assets/Stars_Ui.png");
		loadSprite("brick-tileset", "./assets/Brick_Tileset.png", {
			sliceX: 3,
			sliceY: 4,
			anims: {
				tm: 1,
				tr: 2,
				ml: 3,
				mm: 4,
				mr: 5,
				"ml-2": 6,
				"mm-2": 7,
				"mr-2": 8,
				bl: 9,
				bm: 10,
				br: 11
			}
		});
		loadSprite("brick-oneway-tileset", "./assets/Brick_Oneway.png", {
			sliceX: 3,
			sliceY: 4,
			anims: {
				tl: 0,
				tm: 1,
				tr: 2,
				ml: 3,
				mm: 4,
				mr: 5,
				"ml-2": 6,
				"mm-2": 7,
				"mr-2": 8,
				bl: 9,
				bm: 10,
				br: 11
			}
		});
		loadSprite("castle-background", "./assets/Castle_Background_0.png");
		loadSprite("lava", "./assets/Lava.png", {
			sliceX: 8,
			sliceY: 1,
			anims: {
				wave: {
					from: 0,
					to: 7,
					speed: 16,
					loop: true
				},
				"wave-reversed": {
					from: 7,
					to: 0,
					speed: 16,
					loop: true
				}
			}
		});
		loadSprite("rock-tileset", "./assets/Grass_Rock_Tileset.png", {
			sliceX: 3,
			sliceY: 4,
			anims: {
				tm: 1,
				tr: 2,
				ml: 3,
				mm: 4,
				mr: 5,
				"ml-2": 6,
				"mm-2": 7,
				"mr-2": 8,
				bl: 9,
				bm: 10,
				br: 11
			}
		});
		loadSprite("rock-oneway-tileset", "./assets/Grass_Rock_Oneway.png", {
			sliceX: 3,
			sliceY: 4,
			anims: {
				tl: 0,
				tm: 1,
				tr: 2,
				ml: 3,
				mm: 4,
				mr: 5,
				"ml-2": 6,
				"mm-2": 7,
				"mr-2": 8,
				bl: 9,
				bm: 10,
				br: 11
			}
		});
		loadSprite("cloud", "./assets/Clouds.png", {
			sliceX: 8,
			sliceY: 1,
			anims: {
				wave: {
					from: 0,
					to: 7,
					speed: 16,
					loop: true
				},
				"wave-reversed": {
					from: 7,
					to: 0,
					speed: 16,
					loop: true
				}
			}
		});
		loadSprite("sky-0", "./assets/Sky_Background_0.png");
		loadSprite("sky-1", "./assets/Sky_Background_1.png");
		loadSprite("sky-2", "./assets/Sky_Background_2.png");
		loadSprite("spider-1", "./assets/Spider_1.png", {
			sliceX: 3,
			sliceY: 1,
			anims: {
				crawl: {
					from: 0,
					to: 2,
					loop: true
				},
				idle: 0
			}
		});
		loadSprite("spider-2", "./assets/Spider_2.png", {
			sliceX: 3,
			sliceY: 1,
			anims: {
				crawl: {
					from: 0,
					to: 2,
					loop: true
				},
				idle: 0
			}
		});
		loadSprite("fish", "./assets/Fish_1.png", {
			sliceX: 2,
			sliceY: 1,
			anims: {
				swim: {
					from: 0,
					to: 1,
					loop: true
				}
			}
		});
		loadSprite("flame", "./assets/Flame_1.png", {
			sliceX: 2,
			sliceY: 1,
			anims: {
				swim: {
					from: 0,
					to: 1,
					loop: true
				}
			}
		});
		loadSprite("axe", "./assets/Axe_Trap.png");
		loadSprite("bird", "./assets/Bird_2.png", {
			sliceX: 3,
			sliceY: 1,
			anims: {
				fly: {
					from: 0,
					to: 2,
					speed: 9,
					loop: true
				}
			}
		});
	},
	sounds: () => {
		loadSound("confirm ui", "./sounds/confirm-ui.wav");
		loadSound("jump", "./sounds/jump.wav");
		loadSound("hit", "./sounds/hit.wav");
		loadSound("coin", "./sounds/coin.wav");
		// loadSound("spider-attack", "./sounds/spider-attack.mp3");
		// loadSound("swinging-axe", "./sounds/swinging-axe.mp3");
		loadSound("dive", "./sounds/dive.wav");
	}
};
