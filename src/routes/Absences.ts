import { USER_ABSENCES } from "../rest/endpoints";
import { RestManager } from "../rest/RESTManager";
import { Absence } from "../structures/Absences";

export async function GetAbsences(
  schoolId: string,
  userId: string,
  accessToken: string,
  manager: RestManager,
  year: number,
) {
  return await manager.get<Absence[]>(
    USER_ABSENCES(schoolId, userId),
    { year: year },
    { Authorization: "bearer " + accessToken },
  );
}
