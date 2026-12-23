import { BASE_URL, USER_REMARKS } from "../rest/endpoints";
import { RestManager } from "../rest/RESTManager";
import { Remark } from "../structures/Remark";

const manager = new RestManager(BASE_URL());

/**
 * Returns the list of remarks assigned in a year to a student
 *
 * @param schooldId - The id of the student's school
 * @param studentId - Student's id
 * @param accessToken - The login token to access things
 * @param year - The year to get the remarks from
 * @returns
 */
export async function GetRemarksList(
  schooldId: string,
  studentId: string,
  accessToken: string,
  year: number,
) {
  return await manager.get<Remark[]>(
    USER_REMARKS(schooldId, studentId),
    { year: year },
    { Authorization: "bearer " + accessToken },
  );
}
