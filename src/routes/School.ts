import { RestManager } from "../rest/RESTManager";
import { Schedule, School, SchoolSetting, Holiday } from "../structures/School";
import { BASE_URL, SCHOOL_SCHEDULES, SCHOOL_PUBLIC_MESSAGE, SCHOOL, SCHOOL_SETTINGS, SCHOOL_HOLIDAYS } from "../rest/endpoints";

const manager = new RestManager(BASE_URL())

/**
 *
 * @param schoolId - The id of the school
 * @param year - The year for which to get the infos
 * @returns
 */
export async function GetSchedules(schoolId: string, year: number) {
  return await manager.get<Schedule[]>(SCHOOL_SCHEDULES(schoolId, year.toString()))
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

/**
 * Gets infos about the school
 *
 * @param schoolId - The id of the school
 * @returns
 */
export async function GetSchool(schoolId: string) {
  return await manager.get<School>(SCHOOL(schoolId))
}

/**
 * Gets the school settings
 *
 * @param schoolId - The id of the school
 * @returns
 */
export async function GetSchoolSettings(schoolId: string) {
  return await manager.get<SchoolSetting[]>(SCHOOL_SETTINGS(schoolId))
}

export async function GetSchoolHolidays(schoolId: string) {
  return await manager.get<Holiday[]>(SCHOOL_HOLIDAYS(schoolId))
}
