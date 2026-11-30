var video;

window.addEventListener("load", function() {
	console.log("Good job opening the window");

	video = document.querySelector("#player1");
	video.autoplay = false;
	console.log("Autoplay is set to false");
	video.loop = false;
	console.log("Loop is set to false");
});

document.querySelector("#play").addEventListener("click", function() {
	video.play();
	console.log("Play Video");
	document.querySelector('#volume').textContent = video.volume * 100 + "%";
});

document.querySelector("#pause").addEventListener("click", function() {
	video.pause();
	console.log("Pause Video");
});

document.querySelector("#slower").addEventListener("click", function() {
	video.playbackRate = video.playbackRate * 0.9;
	console.log("Slow down video");
	console.log("Speed is "+ video.playbackRate);
});

document.querySelector("#faster").addEventListener("click", function() {
	video.playbackRate = video.playbackRate / 0.9;
	console.log("Speed up video");
	console.log("Speed is "+ video.playbackRate);
});

document.querySelector("#skip").addEventListener("click", function() {
	var current_time = video.currentTime;
	var new_time = current_time + 10;
	if (new_time + 10 > video.duration) {
		new_time = 0;
	}
	video.currentTime = new_time;
	console.log("Skip ahead");
	console.log("Video current time is "+ video.currentTime);
});

document.querySelector("#mute").addEventListener("click", function() {
	if (video.muted) {
		video.muted = false;
		document.querySelector("#mute").textContent = "Mute";
		console.log("Unmute");
	} else {
		video.muted = true;
		document.querySelector("#mute").textContent = "Unmute";
		console.log("Mute");
	}
});

document.querySelector("#slider").addEventListener("input", function() {
	video.volume = this.value / 100;
	document.querySelector('#volume').textContent = this.value + "%";
	console.log("The current value is " + video.volume);
});

document.querySelector("#vintage").addEventListener("click", function() {
	video.classList.add("oldSchool");
});

document.querySelector("#orig").addEventListener("click", function() {
	video.classList.remove("oldSchool");
});
