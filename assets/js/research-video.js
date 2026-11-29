/* Configure optional playback rates and source-time loop limits. */
(function () {
  document.querySelectorAll('video[data-playback-rate]').forEach(function (video) {
    var rate = Number(video.dataset.playbackRate);
    var clipEnd = Number(video.dataset.clipEnd);

    function setRate() {
      if (Number.isFinite(rate) && rate > 0) {
        video.defaultPlaybackRate = rate;
        video.playbackRate = rate;
      }
    }

    setRate();
    video.addEventListener('loadedmetadata', setRate);
    video.addEventListener('play', setRate);

    if (!Number.isFinite(clipEnd) || clipEnd <= 0) return;

    function checkLoop() {
      if (!video.seeking && video.currentTime >= clipEnd) {
        video.currentTime = 0;
      }
    }

    // Check decoded frames where supported, and retain a timeupdate fallback.
    video.addEventListener('timeupdate', checkLoop);
    if (typeof video.requestVideoFrameCallback === 'function') {
      function onFrame() {
        checkLoop();
        video.requestVideoFrameCallback(onFrame);
      }
      video.requestVideoFrameCallback(onFrame);
    }
  });
}());
