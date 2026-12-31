// AI Meeting Notes Summarizer — core logic
function actionCount(lines) {
  return lines.filter(l=>/will|todo|action/i.test(l)).length;
}
module.exports = { actionCount };
