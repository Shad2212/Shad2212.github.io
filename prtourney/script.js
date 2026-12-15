const r1 = document.getElementById('card1');
const r2 = document.getElementById('card2');
const r3 = document.getElementById('card3');

var imageIndexes = [];

for(var i = 1; i <= 10; i++){
	imageIndexes.push(i);
};

imageIndexes.forEach((i) => {
	const image = document.createElement('img');
	image.src = `./assets/tickets/round1-r${i}.png`;
	r1.appendChild(image);
});

imageIndexes.forEach((i) => {
	const image = document.createElement('img');
	image.src = `./assets/tickets/round2-r${i}.png`;
	r2.appendChild(image);
});

imageIndexes.forEach((i) => {
	const image = document.createElement('img');
	image.src = `./assets/tickets/round3-r${i}.png`;
	r3.appendChild(image);
});
