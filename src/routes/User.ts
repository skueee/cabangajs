import { RestManager } from "../rest/RESTManager";
import { BASE_URL, USER_ATTRIBUTIONS } from "../rest/endpoints";
import { Lesson } from "../structures/User";

const manager = new RestManager(BASE_URL())

export async function GetLessons(schoolId: string, userId: string, accessToken: string, year: number) {
  return await manager.get<Lesson[]>(USER_ATTRIBUTIONS(schoolId, userId), {"year": year}, { "Authorization": "bearer " + accessToken })
}
