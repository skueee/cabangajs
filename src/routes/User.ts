import { RestManager } from "../rest/RESTManager";
import { USER_ATTRIBUTIONS, USER_PROFILE } from "../rest/endpoints";
import { Lesson, Profile } from "../structures/User";

export async function GetLessons(
  schoolId: string,
  userId: string,
  accessToken: string,
  manager: RestManager,
  year: number,
) {
  return await manager.get<Lesson[]>(
    USER_ATTRIBUTIONS(schoolId, userId),
    { year: year },
    { Authorization: "bearer " + accessToken },
  );
}

export async function GetProfiles(accessToken: string, manager: RestManager) {
  return await manager.get<Profile[]>(USER_PROFILE(), undefined, {
    Authorization: "bearer " + accessToken,
  });
}
