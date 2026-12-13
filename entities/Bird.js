export class Bird {
	constructor(positions, ranges, type) {
		this.ranges = ranges;
		this.birds = [];
		for (const position of positions) {
			this.birds.push(add([
				sprite("bird", { anim: "fly" }),
				area({ shape: new Rect(vec2(0), 10, 10) }),
				anchor("center"),
				pos(position),
				scale(4),
				rotate(),
				state("fly-left", ["fly-left", "fly-right", "dive-left", "dive-right"]),
				offscreen(),
				"birds"
			]));
		};
	};
	async fly(bird, moveBy, duration) {
		await tween(
			bird.pos.x,
			bird.pos.x + moveBy,
			duration,
			posX => bird.pos.x = posX,
			easings.linear
		);
	};
	async dive(bird, target, duration) {
		if (!bird.isOffScreen()) play("dive", { volume: 0.05 });;
		await tween(
			bird.pos,
			target,
			duration,
			pos => bird.pos = pos,
			easings.easeInSine
		);
	};
	setMovement() {
		for (const [index, bird] of this.birds.entries()) {
			const flyLeft = bird.onStateEnter("fly-left", async () => {
				bird.flipX = false;
				await this.fly(bird, -this.ranges[index], 0.5);
				bird.enterState("dive-left");
			});
			const flyRight = bird.onStateEnter("fly-right", async () => {
				bird.flipX = true;
				await this.fly(bird, this.ranges[index], 0.5);
				bird.enterState("dive-right");
			});
			const diveLeft = bird.onStateEnter("dive-left", async () => {
				await this.dive(bird, vec2(bird.pos.x - this.ranges[index], bird.pos.y + this.ranges[index]), 0.5);
				await this.dive(bird, vec2(bird.pos.x - this.ranges[index], bird.pos.y - this.ranges[index]), 0.5);
				bird.enterState("fly-right");
			});
			const diveRight = bird.onStateEnter("dive-right", async () => {
				await this.dive(bird, vec2(bird.pos.x + this.ranges[index], bird.pos.y + this.ranges[index]), 0.5);
				await this.dive(bird, vec2(bird.pos.x + this.ranges[index], bird.pos.y - this.ranges[index]), 0.5);
				bird.enterState("fly-left");
			});
			onSceneLeave(() => {
				flyLeft.cancel();
				flyRight.cancel();
				diveLeft.cancel();
				diveRight.cancel();
			});
		};
	};
};