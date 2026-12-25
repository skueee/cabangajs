export class Absence {
  /**
   *
   * @param id - The ID of the absence
   * @param studentId - The iID of the student
   * @param date - The date in YYY-MM-DD
   * @param hour - The hour
   * @param creationDate - The creation date? I have none with it so cant test.
   * @param originatedByTeacher - If it comes from a teacher
   * @param originatorFirstname - First name of the teacher
   * @param originatorLastname - Last name of the teacher
   */
  constructor(
    public id: number,
    public studentId: number,
    public date: string,
    public hour: string,
    public creationDate: null | string,
    public originatedByTeacher: boolean,
    public originatorFirstname: string,
    public originatorLastname: string,
  ) {}
}
