/**
 * A schedule is a little stucture containing a period of an hourtable and a label for it
 *
 * @param hour - The hour of the schedule
 * @param name - The name of the schedule
 */
export class Schedule {
  constructor(
    public hour: string,
    public label: string,
  ) {}
}
