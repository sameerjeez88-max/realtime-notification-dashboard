// AI Voice Note Transcriber — core logic
function chunkCount(seconds,chunk) {
  return Math.ceil(seconds/chunk);
}
module.exports = { chunkCount };
