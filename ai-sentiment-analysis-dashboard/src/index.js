// AI Sentiment Analysis Dashboard — core logic
function sentimentLabel(score) {
  if(score>0.2) return 'positive'; if(score<-0.2) return 'negative'; return 'neutral';
}
module.exports = { sentimentLabel };
