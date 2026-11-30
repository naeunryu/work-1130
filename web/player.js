"use strict";

const video = document.querySelector("#world-video");
const videoSource = video.querySelector("source");
const videoTools = document.querySelector("#video-tools");
const videoError = document.querySelector("#video-error");
const mapFrame = document.querySelector("#map-frame");
const videoView = document.querySelector("#video");
const mapView = document.querySelector("#map");
const navigationLinks = document.querySelectorAll("[data-view]");

function updateView() {
  const showingMap = window.location.hash === "#map";
  videoView.hidden = showingMap;
  mapView.hidden = !showingMap;

  if (showingMap) {
    video.pause();
    if (!mapFrame.hasAttribute("src")) {
      mapFrame.src = "map.html";
    }
  }

  navigationLinks.forEach(link => {
    const active = link.dataset.view === (showingMap ? "map" : "video");
    if (active) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

function showVideoError() {
  videoError.hidden = false;
  videoTools.hidden = true;
}

video.addEventListener("error", showVideoError);
videoSource.addEventListener("error", showVideoError);

function showVideoControls() {
  videoTools.hidden = !Number.isFinite(video.duration);
}

video.addEventListener("loadedmetadata", showVideoControls);
showVideoControls();

document.querySelectorAll("[data-seek]").forEach(button => {
  button.addEventListener("click", () => {
    const offset = button.dataset.seek;
    if (offset === "start") {
      video.currentTime = 0;
      video.play().catch(() => video.focus());
      return;
    }

    const target = video.currentTime + Number(offset);
    video.currentTime = Math.max(0, Math.min(video.duration, target));
  });
});

document.querySelector("#playback-rate").addEventListener("change", event => {
  video.playbackRate = Number(event.currentTarget.value);
});

window.addEventListener("hashchange", updateView);
updateView();
