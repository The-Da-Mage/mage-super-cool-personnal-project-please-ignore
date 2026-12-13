class UIManager {
	constructor() { };
	displayMainMenu() {
		add([
			sprite("forest-background"),
			scale(4)
		]);
		add([
			sprite("logo"),
			area(),
			anchor("center"),
			pos(center().x, center().y - 200),
			scale(8)
		]);
		this.displayBlinkingMessage("Press [ ENTER ] to Start Game.", vec2(center().x, center().y));
		onKeyPress("enter", () => {
			play("confirm ui", { speed: 1.5 });
			go("controls");
		});
	};

	displayBlinkingMessage(content, position) {
		const message = add([
			text(content, {
				size: 24,
				font: "Round"
			}),
			area(),
			anchor("center"),
			pos(position),
			opacity(),
			state("flash-up", ["flash-up", "flash-down"])
		]);

		message.onStateEnter("flash-up", async () => {
			await tween(
				message.opacity,
				0,
				0.5,
				opacity => message.opacity = opacity,
				easings.linear
			);
			message.enterState("flash-down");
		});

		message.onStateEnter("flash-down", async () => {
			await tween(
				message.opacity,
				1,
				0.5,
				opacity => message.opacity = opacity,
				easings.linear
			);
			message.enterState("flash-up");
		});
	};

	displayControls() {
		add([
			sprite("forest-background"),
			scale(4)
		]);
		add([
			text("Controls", {
				font: "Round",
				size: 80
			}),
			area(),
			anchor("center"),
			pos(center().x, center().y - 200)
		]);

		const controlPrompts = add([
			pos(center().x + 30, center().y)
		]);
		controlPrompts.add([
			sprite("arrow-up"),
			pos(0, -80)
		]);
		controlPrompts.add([sprite("arrow-down")]);
		controlPrompts.add([
			sprite("arrow-right"),
			pos(80, 0)
		]);
		controlPrompts.add([
			sprite("arrow-left"),
			pos(-80, 0)
		]);
		controlPrompts.add([
			sprite("space-key"),
			pos(-200, 0)
		]);
		controlPrompts.add([
			text("Jump", {
				font: "Round",
				size: 32
			}),
			area(),
			anchor("center"),
			pos(-150, 100)
		]);
		controlPrompts.add([
			text("Move", {
				font: "Round",
				size: 32
			}),
			area(),
			anchor("center"),
			pos(50, 110)
		]);
		this.displayBlinkingMessage("Press [ ENTER ] to Start Game.", vec2(center().x, center().y + 200));
		onKeyPress("enter", () => {
			play("confirm ui");
			go("1");
		});
	};
	displayCoinCount() {
		this.coinCountUI = add([
			text("", {
				font: "Round",
				size: 50,
			}),
			{
				fullCoinCount: get("coin", { recursive: true }).length
			},
			fixed(),
			pos(70, 70)
		]);
		this.coinCountUI.add([
			sprite("coin-icon"),
			pos(-60, 0),
			scale(3)
		]);
	};
	displayLivesCount() {
		this.livesCountUI = add([
			text("", {
				font: "Round",
				size: 50,
			}),
			fixed(),
			pos(70, 10)
		]);
		this.livesCountUI.add([
			sprite("star-icon"),
			pos(-60, -5),
			scale(3)
		]);
	};

	displayGameOverScreen() {
		add([rect(1280, 720), color(0, 0, 0)]);
		add([
			text("Game Over!", { size: 50, font: "Round" }),
			area(),
			anchor("center"),
			pos(center())
		]);

		this.displayBlinkingMessage("Press [ ENTER ] to Restart Game", vec2(center().x, center().y + 100));
		onKeyPress("enter", () => { location.reload() });
	};

	displayEndGameScreen() {
		add([rect(1280, 720), color(0, 0, 0)]);
		add([
			text("You win!", { size: 50, font: "Round" }),
			area(),
			anchor("center"),
			pos(center())
		]);

		this.displayBlinkingMessage("Press [ ENTER ] to Restart Game", vec2(center().x, center().y + 100));
		onKeyPress("enter", () => { location.reload() });
	};
};

export const uiManager = new UIManager();