export class Projectile {
	constructor(positions, ranges, type) {
		this.ranges = ranges;
		this.projectiles = [];
		this.type = type;
		for (const position of positions) {
			this.projectiles.push(add([
				sprite(type, { anim: "swim" }),
				pos(position),
				area({
					shape: new Rect(vec2(0, 4.5), 20, 6)
				}),
				anchor("center"),
				scale(4),
				rotate(type === "fish" ? 90 : 0),
				state("launch", ["launch", "fall"]),
				offscreen(),
				"fish"
			]));
		};
	};
	setMovement() {
		for (const [index, projectile] of this.projectiles.entries()) {
			const launch = projectile.onStateEnter("launch", async () => {
				if (this.type === "fish") {
					projectile.flipX = false;
				} else {
					projectile.fliY = false;
				};
				await tween(
					projectile.pos.y,
					projectile.pos.y - this.ranges[index],
					2,
					posY => projectile.pos.y = posY,
					easings.easeOutSine
				);
				projectile.enterState("fall");
			});
			const fall = projectile.onStateEnter("fall", async () => {
				if (this.type === "fish") {
					projectile.flipX = true;
				} else {
					projectile.fliY = true;
				};
				await tween(
					projectile.pos.y,
					projectile.pos.y + this.ranges[index],
					2,
					posY => projectile.pos.y = posY,
					easings.easeOutSine
				);
				projectile.enterState("launch");
			});
			onSceneLeave(() => {
				launch.cancel();
				fall.cancel();
			});
		};

	};
}