import { BASE_URL, USER_ABSENCES } from "../rest/endpoints";
import { RestManager } from "../rest/RESTManager";
import { Absence } from "../structures/Absences";

const manager = new RestManager(BASE_URL());

export async function GetAbsences(
  schoolId: string,
  userId: string,
  accessToken: string,
  year: number,
) {
  return await manager.get<Absence[]>(
    USER_ABSENCES(schoolId, userId),
    { year: year },
    { Authorization: "bearer " + accessToken },
  );
}
