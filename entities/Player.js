import { randomDecimal } from "../utils/Mage Utils/Random.js";

export class Player {
	isRespawning = false;
	heightDelta = 0;
	isMoving = false;
	coyoteLapse = 0.1;
	coins = 0;

	constructor(
		posX,
		posY,
		speed,
		jumpPower,
		lives = 3,
		currentLevel,
		isInTerminal
	) {
		this.isInTerminal = isInTerminal;
		this.currentLevel = currentLevel;
		this.initialX = posX;
		this.initialY = posY;
		this.makePlayer();
		this.setPlayerControls();
		this.speed = speed;
		this.jumpPower = jumpPower;
		this.lives = lives;
		this.previousHeight = this.gameObj.pos.y;
	};
	makePlayer() {
		this.gameObj = add([
			sprite("player", { anim: "idle" }),
			area({ shape: new Rect(vec2(0, 3), 8, 8) }),
			anchor("center"),
			pos(this.initialX, this.initialY),
			scale(4),
			body(),
			"player"
		]);
	};
	setPlayerControls() {
		onKeyDown("left", () => {
			if (this.gameObj.curAnim() !== "run") {
				this.gameObj.play("run");
			};
			this.gameObj.flipX = true;
			if (!this.isRespawning) {
				this.gameObj.move(-this.speed, 0);
				this.isMoving = true;
			};
		});
		onKeyDown("right", () => {
			if (this.gameObj.curAnim() !== "run") {
				this.gameObj.play("run");
			};
			this.gameObj.flipX = false;
			if (!this.isRespawning) {
				this.gameObj.move(this.speed, 0);
				this.isMoving = true;
			};
		});
		onKeyDown("space", () => {
			if (this.gameObj.isGrounded() && !this.isRespawning) {
				this.gameObj.jump(this.jumpPower);
				play("jump");
				this.hasJumpedOnce = true;
			};
			if (!this.gameObj.isGrounded() && time() - this.timeSinceLastGrounded < this.coyoteLapse && !this.hasJumpedOnce) {
				this.gameObj.jump(this.jumpPower);
				play("jump");
				this.hasJumpedOnce = true;
			};
		});
		onKeyRelease(() => {
			if (isKeyReleased("right") || isKeyReleased("left")) {
				this.gameObj.play("idle");
				this.isMoving = false;
			};
		});
	};
	respawnPlayer() {
		play("hit", { speed: randomDecimal(0.5, 2, 3) });
		if (this.lives > 0) {
			this.gameObj.pos = vec2(this.initialX, this.initialY);
			this.lives--;
			this.isRespawning = true;
			setTimeout(() => this.isRespawning = false, 500);
		} else {
			go("gameover");
		};
	};
	update() {
		onUpdate(() => {
			this.heightDelta = this.previousHeight - this.gameObj.pos.y;
			this.previousHeight = this.gameObj.pos.y;

			if (this.gameObj.pos.y > 1000) {
				this.respawnPlayer();
			};

			if (!this.isMoving) {
				this.gameObj.play("idle");
			}

			if (!this.gameObj.isGrounded()) {
				if (this.heightDelta > 0 && (this.gameObj.curAnim() !== "jump-up")) {
					this.gameObj.play("jump-up");
				};
				if (this.heightDelta < 0 && (this.gameObj.curAnim() !== "jump-down")) {
					this.gameObj.play("jump-down");
				};
			};
			if (this.gameObj.isGrounded()) {
				this.hasJumpedOnce = false;
				this.timeSinceLastGrounded = time();
			};
		});
	};
	enablePassthrough() {
		this.gameObj.onBeforePhysicsResolve((collision) => {
			if (collision.target.is("passthrough") && (this.gameObj.isJumping() || isKeyDown("down"))) {
				collision.preventResolution();
			};
		});
	};
	enableCoinPickup() {
		this.gameObj.onCollide("coin", coin => {
			this.coins++
			destroy(coin);
			play("coin")
		});
	};

	updateCoinCount(coinCountUI) {
		onUpdate(() => {
			// console.log(this.coins, this.currentLevel)
			coinCountUI.text = `${this.coins} / ${coinCountUI.fullCoinCount}`;
			if (this.coins == coinCountUI.fullCoinCount) {
				if (!this.isInTerminal) {
					go(String(this.currentLevel + 1));
				} else {
					go("end");
				};
			};
		});
	};
	updateLives(livesCountUI) {
		onUpdate(() => {
			livesCountUI.text = this.lives;
		});
	};
	enableDying() {
		this.gameObj.onCollide("spiders", () => {
			this.respawnPlayer();
		});
		this.gameObj.onCollide("fish", () => {
			this.respawnPlayer();
		});
		this.gameObj.onCollide("axes", () => {
			this.respawnPlayer();
		});
		this.gameObj.onCollide("birds", () => this.respawnPlayer());
	};
};