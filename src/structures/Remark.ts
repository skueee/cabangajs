/**
 * How a parent is defined in a remark
 *
 * @param id - The ID of the parent
 * @param firstName - The first name of the parent
 * @param lastName - The last name of the parent
 */
export class RemarkParent {
  constructor(
    public id: number,
    public firstName: string,
    public lastName: string,
  ) {}
}

/**
 * All the infos a Remark can have
 *
 * @param authorFirstName - The first name of the professor that assigned the remark
 * @param authorId - The ID of the professor that assigned the remark
 * @param authorLastName - The last name of the professor that assigned the remark
 * @param className - The name of the student class
 * @param date - The date in YYYY-MM-DD format
 * @param hour - The (rounded) hour at which the remark was assigned
 * @param id - The id of the remark
 * @param processedByDisciplinaryStaffMember - Wether if a disciplinary staff member processed (or not) the remark
 * @param studentFirstName - The first name of the student
 * @param studentId - The id of the student
 * @param studentLastName - The last name of the student
 * @param text - The justification of the remark
 * @param type - The "type" of the remark (need to confirm if this is for everyone, but in my case PEDAGOGIC or DISCIPLINARY)
 * @param viewedByFirstParent - Wether a parent has seen the remark
 * @param viewedByParents - An array containing each parent that has seen the remark
 * @param viewedBySecondParent - Wether a second parent has seen the remark
 */
export class Remark {
  constructor(
    public authorFirstName: string,
    public authorId: number,
    public authorLastName: string,
    public className: string,
    public date: string,
    public hour: string,
    public id: number,
    public processedByDisciplinaryStaffMember: boolean,
    public studentFirstName: string,
    public studentId: number,
    public studentLastName: string,
    public text: string,
    public type: string,
    public viewedByFirstParent: boolean,
    public viewedByParents: RemarkParent[],
    public viewedBySecondParent: boolean,
  ) { }
}
