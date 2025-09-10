function getAverage(scores) {
  let mean = 0;

  for (const score of scores) {
    mean += score;
  }
  mean = mean / scores.length;

  return mean;
}

function getGrade(score) {
  if(score === 100){
    return "A++";
  }else if(score >= 90){
    return "A";
  }else if (score >= 80){
    return "B";
  }else if (score >= 70){
    return "C";
  }else if (score >= 60){
    return "D";
  }

    return "F";
}

function hasPassingGrade(score) {
  return getGrade(score) !== "F";
}

function studentMsg(totalScores, studentScore) {
    if(hasPassingGrade(studentScore)){
        console.log(`Class average: ${getAverage(totalScores)}. Your grade: ${getGrade(studentScore)}. You passed the course.`);
        return;
    }

    console.log(`Class average: ${getAverage(totalScores)}. Your grade: ${getGrade(studentScore)}. You failed the course.`);
}