export class Evaluation {
  /**
   *
   * @param attributionId - ID of the assigned lesson
   * @param code - Some letters to indentify the subject? Idk.
   * @param comment - A comment left by the teacher
   * @param date - The date of the evaluation (YYYY-MM-DD)
   * @param formative - If the evaluation is formative or sommative
   * @param evaluationId - The ID of the evaluation
   * @param studentId - The ID of the student
   * @param maximumScore - The max score
   * @param periodCode - The code of the period (ex: JanS for January Somative)
   * @param schoolId - The id of the school
   * @param score - The score got by the student
   * @param studentEvaluationCompetencesScoresView - An array with the different competences
   * @param subject - The subject name
   * @param title - The title of the evaluation
   * @param visible - If it is visible
   * @param year - The year of the evaluation
   */
  constructor(
    public attributionId: number,
    public code: string,
    public comment: string | null,
    public date: string,
    public formative: boolean,
    public evaluationId: number,
    public studentId: number,
    public maximumScore: number,
    public periodCode: string,
    public schoolId: string,
    public score: number,
    public studentEvaluationCompetencesScoresView: studentEvaluationCompetencesScore[],
    public subject: string,
    public title: string,
    public visible: boolean,
    public year: number,
  ) {}
}

export class studentEvaluationCompetencesScore {
  /**
   *
   * @param code - Some letters to indentify the subject? Idk.
   * @param competenceId - The id of the competence
   * @param evaluationId - The id of the evaluation of this competence
   * @param studentId - The id of the student
   * @param maximumScore - The maximum score of the competence
   * @param name - The name of the competence
   * @param score - The score got by the student
   */
  constructor(
    public code: string,
    public competenceId: number,
    public evaluationId: number,
    public studentId: number,
    public maximumScore: number,
    public name: string,
    public score: string,
  ) {}
}
