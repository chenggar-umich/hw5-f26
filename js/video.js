let video = document.getElementById("player1");
let slider = document.getElementById("slider");
let volume = document.getElementById("volume");
volume.textContent = slider.value + "%";

/* Source: https://www.w3schools.com/howto/howto_js_rangeslider.asp */
slider.oninput = function() {
	volume.innerHTML = this.value + "%";
	video.volume = this.value / 100;
	console.log("Volume is", video.volume)
};

/* Source: https://www.w3schools.com/tags/ref_av_dom.asp */
window.addEventListener("load", function() {
	console.log("Good job opening the window");
	console.log("Auto play is set to false");
	console.log("Loop is set to false");
	video.autoplay = false;
	video.loop = false;
});

document.querySelector("#play").addEventListener("click", function() {
	console.log("Play Video");
	video.play()
	video.volume = slider.value / 100;
});

document.querySelector("#pause").addEventListener("click", function() {
	console.log("Pause Video");
	video.pause()
});

document.querySelector("#slower").addEventListener("click", function() {
	console.log("Slow Down Video");
	video.playbackRate *= 0.9;
	console.log("Speed Is", video.playbackRate);
});

document.querySelector("#faster").addEventListener("click", function() {
	console.log("Speed Up Video");
	video.playbackRate *= 1.1;
	console.log("Speed Is", video.playbackRate);
});

document.querySelector("#skip").addEventListener("click", function() {
	console.log("Video current time is", video.currentTime)
	if (video.ended) {
		video.currentTime = 0;
	} else {
		video.currentTime += 10;
	}
});

document.querySelector("#mute").addEventListener("click", function() {
	let mute = document.getElementById("mute")
	if (video.muted) {
		console.log("Unmute Video")
		mute.textContent = "Mute";
		video.muted = false;
	} else {
		console.log("Mute Video")
		mute.textContent = "Unmute";
		video.muted = true;
	}
});

/* Source: https://www.w3schools.com/howto/howto_js_add_class.asp */
document.querySelector("#vintage").addEventListener("click", function() {
	video.classList.add("oldSchool");
});

/* Source: https://www.w3schools.com/howto/howto_js_remove_class.asp */
document.querySelector("#orig").addEventListener("click", function() {
	video.classList.remove("oldSchool");
});