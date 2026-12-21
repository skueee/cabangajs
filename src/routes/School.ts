import { RestManager } from "../rest/RESTManager";
import { Schedule } from "../structures/School";
import { BASE_URL, SCHOOL_SCHEDULES, SCHOOL_PUBLIC_MESSAGE } from "../rest/endpoints";

const manager = new RestManager(BASE_URL())

/**
 *
 * @param schoolId - The id of the school
 * @param year - The year for which to get the infos
 * @returns
 */
export async function GetSchedules(schoolId: string, year: string) {
  return await manager.get<Schedule[]>(SCHOOL_SCHEDULES(schoolId, year))
}

/**
 * Gets the public message (the one shown on the homescreen)
 *
 * @param schoolId - The id of the school
 * @returns
 */
export async function GetPublicMessage(schoolId: string) {
  return (await manager.get<{ text: string }>(SCHOOL_PUBLIC_MESSAGE(schoolId))).text
}
