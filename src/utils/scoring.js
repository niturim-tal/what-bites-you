import {
  CLOSE_MATCH_THRESHOLD,
  MATCH_LEVELS,
  PESTS,
  QUESTIONS,
} from '../data/quizData';

/**
 * מחשב את ציוני ההתאמה של כל 7 המזיקים על סמך התשובות שנבחרו בשאלון.
 *
 * @param {Record<string, string[]>} answers - מיפוי מזהה שאלה -> מערך מזהי תשובות שנבחרו
 * @returns {{
 *   rankedPests: Array<{
 *     pest: object,
 *     rawScore: number,
 *     matchPercent: number,
 *     strongCount: number,
 *     noneCount: number,
 *   }>,
 *   topResult: object,
 *   closeAlternatives: Array<object>,
 *   maxPossibleScore: number,
 *   isLowConfidence: boolean,
 * }}
 */
export function calculateResults(answers) {
  const tally = Object.fromEntries(
    PESTS.map((pest) => [
      pest.id,
      {
        pest,
        rawScore: 0,
        strongCount: 0,
        noneCount: 0,
      },
    ])
  );

  let maxPossibleScore = 0;

  for (const question of QUESTIONS) {
    const selectedIds = answers[question.id] || [];
    for (const optionId of selectedIds) {
      const option = question.options.find((opt) => opt.id === optionId);
      if (!option || !option.scores) continue;

      const optionMax = Math.max(0, ...Object.values(option.scores));
      maxPossibleScore += optionMax;

      for (const pest of PESTS) {
        const delta = option.scores[pest.id] ?? MATCH_LEVELS.NEUTRAL;
        tally[pest.id].rawScore += delta;
        if (delta === MATCH_LEVELS.STRONG) {
          tally[pest.id].strongCount += 1;
        } else if (delta === MATCH_LEVELS.NONE) {
          tally[pest.id].noneCount += 1;
        }
      }
    }
  }

  const rankedPests = Object.values(tally)
    .map((entry) => {
      let matchPercent;
      if (maxPossibleScore === 0) {
        // במקרה שכל התשובות היו ניטרליות ("לא יודע" / "לא ראיתי")
        matchPercent = 35;
      } else if (entry.rawScore <= 0) {
        // מיפוי מדורג לטווח נמוך (5% עד 18%) עבור ציונים שליליים/אפס
        const softened = Math.round(18 + entry.rawScore * 1.5);
        matchPercent = Math.max(5, Math.min(18, softened));
      } else {
        // נירמול הציון החיובי ביחס לתקרת הניקוד האפשרית (מוגבל ל-98% כיוון שזהו אבחון ראשוני)
        const ratio = entry.rawScore / maxPossibleScore;
        matchPercent = Math.max(20, Math.min(98, Math.round(ratio * 100)));
      }

      return {
        ...entry,
        matchPercent,
      };
    })
    .sort((a, b) => {
      if (b.rawScore !== a.rawScore) return b.rawScore - a.rawScore;
      if (b.strongCount !== a.strongCount) return b.strongCount - a.strongCount;
      if (a.noneCount !== b.noneCount) return a.noneCount - b.noneCount;
      return a.pest.name.localeCompare(b.pest.name, 'he');
    });

  const topResult = rankedPests[0];

  // מזיקים נוספים שההפרש שלהם מהמקום הראשון הוא עד 2 נקודות (כולל שוויון)
  const closeAlternatives =
    maxPossibleScore > 0
      ? rankedPests
          .slice(1)
          .filter(
            (candidate) =>
              topResult.rawScore - candidate.rawScore <= CLOSE_MATCH_THRESHOLD
          )
      : [];

  const isLowConfidence = maxPossibleScore === 0 || topResult.rawScore <= 0;

  return {
    rankedPests,
    topResult,
    closeAlternatives,
    maxPossibleScore,
    isLowConfidence,
  };
}
