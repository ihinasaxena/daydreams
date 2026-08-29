function setMood(mood) {alert("Mood set to: " + mood);}}
const video = document.getElementById('video');
navigator.mediaDevices.getUserMedia({ video: true })
    .then(stream => {
        video.srcObject = stream;
    })
    .catch(err => {
        console.log('Error accessing webcam: ', err);
    });

function takePhoto() {
    const canvas = document.getElementById('canvas');
    const video = document.getElementById('video');
    const ctx = canvas.getContext("2d");
    const downloadLink = document.getElementById("downloadLink");
navigator.mediaDevices.getUserMedia({ video: true })
  .then(stream => {
    video.srcObject = stream;
  })
  .catch(err => {
    console.log("Camera error:", err);
  });

function takePhoto() {
  if (video.videoWidth === 0 || video.videoHeight === 0) {
    alert("Camera is still loading. Try again in 1 second.");
    return;
  }
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  const imageURL = canvas.toDataURL("image/png");
  downloadLink.href = imageURL;
}
