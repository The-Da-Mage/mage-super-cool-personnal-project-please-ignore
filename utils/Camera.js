export default function attachCamera(attachedObj,offsetX,height) {
	onUpdate(() => {
		camPos(attachedObj.pos.x + offsetX,height);
	});
};