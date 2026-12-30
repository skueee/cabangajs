import { USER_DIARY, USER_DIARY_ASSIGNMENT } from "../rest/endpoints";
import { RestManager } from "../rest/RESTManager";
import { Attribution } from "../structures/Attribution";

/**
 * Returns a list with the attributions in the agenda of the user
 *
 * @param schoolId - The id of the school
 * @param studentId - The id of the student
 * @param accessToken - The login token to access the data
 * @param manager - The RestManager to execute requests
 * @param from - The start date, in YYYY-MM-DD format
 * @param to - The end date, in YYYY-MM-DD format
 * @returns
 */
export async function GetAssignmentsList(
  schoolId: string,
  studentId: string,
  accessToken: string,
  manager: RestManager,
  from: string,
  to: string,
) {
  const response = await manager.get<any[]>( // eslint-disable-line @typescript-eslint/no-explicit-any
    USER_DIARY(schoolId, studentId),
    { from: from, to: to },
    { Authorization: "bearer " + accessToken },
  );

  const attributions: Attribution[] = response.map(
    (item) =>
      new Attribution(
        item.id,
        item.date,
        item.homeworkDone,
        item.hour,
        item.attributionId,
        item.lessonName,
        item.lessonSubject ?? null,
        item.homework ?? null,
        item.remark ?? null,
        studentId,
        schoolId,
      ),
  );

  return attributions;
}

/**
 *
 * @param id - The id of the assignment
 * @param schoolId - The id of the school
 * @param studentId - The id of the studen
 * @param manager - The RestManager to execute request
 * @param completed - The completion state of the assignment
 * @param remark - The note of the assignment
 * @param accessToken - Login token to access the data
 */
export async function SetAssignmentStates(
  id: number,
  studentId: string,
  schoolId: string,
  manager: RestManager,
  completed: boolean,
  remark: string,
  accessToken: string,
) {
  return await manager.patch(
    USER_DIARY_ASSIGNMENT(schoolId, studentId, String(id)),
    { homeworkDone: completed, remark: remark },
    undefined,
    {
      headers: {
        Authorization: "Bearer " + accessToken,
      },
    },
  );
}
