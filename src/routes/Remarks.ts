import { USER_REMARKS } from "../rest/endpoints";
import { RestManager } from "../rest/RESTManager";
import { Remark } from "../structures/Remark";

/**
 * Returns the list of remarks assigned in a year to a student
 *
 * @param schooldId - The id of the student's school
 * @param studentId - Student's id
 * @param accessToken - The login token to access things
 * @param manager - The RestManager to execute request
 * @param year - The year to get the remarks from
 * @returns
 */
export async function GetRemarksList(
  schooldId: string,
  studentId: string,
  accessToken: string,
  manager: RestManager,
  year: number,
) {
  return await manager.get<Remark[]>(
    USER_REMARKS(schooldId, studentId),
    { year: year },
    { Authorization: "bearer " + accessToken },
  );
}
