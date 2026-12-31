import { Address } from "./Misc";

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

export class StudentSchedule {
  constructor(
    public teacherScheduleId: number,
    public schoolId: string,
    public activeSchoolYear: number,
    public studentId: number,
    public dayOfWeek: string,
    public hour: string,
    public attributionId: string,
    public lessonSubject: string,
    public lessonPeriodsPerWeek: string,
    public teacherId: string,
    public teacherFirstName: string,
    public teacherLastName: string,
    public classroomResourceId: null | any, // eslint-disable-line @typescript-eslint/no-explicit-any
    public classroomResourceReference: null | any, // eslint-disable-line @typescript-eslint/no-explicit-any
    public classroomResourceDescription: null | any, // eslint-disable-line @typescript-eslint/no-explicit-any
    public classroomsYearlyReservations: any, // eslint-disable-line @typescript-eslint/no-explicit-any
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

export class Profile {
  /**
   *
   * @param cabangaLite - Wether the student is in a Cabanga Lite instance?
   * @param firstName - The first name of the student
   * @param id - The id of the student
   * @param lastName - The last name of the student
   * @param parent - Wether it is a parent
   * @param schoolId - The ID of the school
   * @param schoolName - The name of the school
   * @param staffMember - Wether it is a staff member
   * @param student - Wether it is a student
   * @param type - The type of the account (ex: "STUDENT")
   */
  constructor(
    public cabangaLite: boolean,
    public firstName: string,
    public id: number,
    public lastName: string,
    public parent: boolean,
    public schoolId: string,
    public schoolName: string,
    public staffMember: boolean,
    public student: boolean,
    public type: string,
  ) {}
}

export class Student {
  /**
   *
   * @param address - The address of the student
   * @param birthDate - The birthDate of the student
   * @param classesHistory - All the classes the student was in
   * @param email - Email of the student
   * @param firstName - First name of the student
   * @param gender - Gender of the student, ex "MALE"
   * @param hasDaspa
   * @param hasSpecificNeed
   * @param hasValidEmail - If the email is valid
   * @param id - StudentId
   * @param lastName - Last name of the student
   * @param parentRelations - Parents of the student
   * @param photoLink - Link to a photo of the student. May expire quickly
   * @param proEcoId - The proEco ID of the student if enabled
   */
  constructor(
    public address: Address,
    public birthDate: string,
    public classesHistory: StudentClass[],
    public email: string,
    public firstName: string,
    public gender: string,
    public hasDaspa: boolean,
    public hasSpecificNeed: boolean,
    public hasValidEmail: boolean,
    public id: number,
    public lastName: string,
    public parentRelations: StudentParent[],
    public photoLink: string,
    public proEcoId: number | undefined,
  ) {}
}

export class StudentClass {
  constructor(
    public classId: number,
    public className: string,
    public endDate: null | string,
    public startDate: null | string,
    public year: number,
  ) {}
}

export class StudentParent {
  constructor(
    public address: Address,
    public email: string | undefined,
    public firstName: string,
    public hasValidEmail: boolean,
    public id: string,
    public parentId: number,
    public lastName: string,
    public communicationEnabled: boolean,
    public communicationType: string | undefined,
    public status: string,
    public phoneNumber: string | undefined,
  ) {}
}
