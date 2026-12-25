export class Absence {
  constructor(
    public id: number,
    public studentId: number,
    public date: string,
    public hour: string,
    public creationDate: boolean,
    public originatedByTeacher: boolean,
    public originatorFirstname: string,
    public originatorLastname: string,
  ) {}
}
