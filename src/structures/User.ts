export class Lesson {
  /**
   *
   * @param attributionId - The id of the lesson
   * @param year - The scholar year of the lesson
   * @param lessonName - The name of the lesson
   * @param lessonHours - The number of hours of the lesson
   * @param teachers - An array with the teachers giving this lesson to the student
   */
  constructor(
    public attributionId: number,
    public year: number,
    public lessonName: string,
    public lessonHours: number,
    public teachers: Teacher[],
  ) {}
}

export class Teacher {
  /**
   *
   * @param teacherId - The ID of the teacher
   * @param teacherFirstName - The first name of the teacher
   * @param teacherLastName - The last name of the teacher
   * @param teacherEmail - The email of the teacher
   */
  constructor(
    public teacherId: number,
    public teacherFirstName: string,
    public teacherLastName: string,
    public teacherEmail: string,
  ) {}
}
