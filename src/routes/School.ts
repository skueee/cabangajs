import { RestManager } from "../rest/RESTManager";
import { Schedule, School, SchoolSetting, Holiday } from "../structures/School";
import {
  SCHOOL_SCHEDULES,
  SCHOOL_PUBLIC_MESSAGE,
  SCHOOL_INFOS,
  SCHOOL_SETTINGS,
  SCHOOL_HOLIDAYS,
} from "../rest/endpoints";

/**
 *
 * @param schoolId - The id of the school
 * @param accessToken - The login token to access things
 * @param manager - The RestManager to execute request
 * @param year - The year for which to get the infos
 * @returns
 */
export async function GetSchedules(
  schoolId: string,
  accessToken: string,
  manager: RestManager,
  year: number,
) {
  return await manager.get<Schedule[]>(
    SCHOOL_SCHEDULES(schoolId, year.toString()),
    undefined,
    { Authorization: "bearer " + accessToken },
  );
}

/**
 * Gets the public message (the one shown on the homescreen)
 *
 * @param schoolId - The id of the school
 * @param accessToken - The login token to access things
 * @param manager - The RestManager to execute request
 * @returns
 */
export async function GetPublicMessage(
  schoolId: string,
  accessToken: string,
  manager: RestManager,
) {
  return (
    await manager.get<{ text: string }>(
      SCHOOL_PUBLIC_MESSAGE(schoolId),
      undefined,
      { Authorization: "bearer " + accessToken },
    )
  ).text;
}

/**
 * Gets infos about the school
 *
 * @param schoolId - The id of the school
 * @param accessToken - The login token to access things
 * @param manager - The RestManager to execute request
 * @returns
 */
export async function GetSchool(
  schoolId: string,
  accessToken: string,
  manager: RestManager,
) {
  return await manager.get<School>(SCHOOL_INFOS(schoolId), undefined, {
    Authorization: "bearer " + accessToken,
  });
}

/**
 * Gets the school settings
 *
 * @param schoolId - The id of the school
 * @param accessToken - The login token to access things
 * @param manager - The RestManager to execute request
 * @returns
 */
export async function GetSchoolSettings(
  schoolId: string,
  accessToken: string,
  manager: RestManager,
) {
  return await manager.get<SchoolSetting[]>(
    SCHOOL_SETTINGS(schoolId),
    undefined,
    { Authorization: "bearer " + accessToken },
  );
}

/**
 * Gets the school holidays
 *
 * @param schoolId - The id of the school
 * @param accessToken - The login token to access things
 * @param manager - The RestManager to execute request
 * @returns
 */
export async function GetSchoolHolidays(
  schoolId: string,
  accessToken: string,
  manager: RestManager,
  year: number,
) {
  return await manager.get<Holiday[]>(
    SCHOOL_HOLIDAYS(schoolId),
    { year: year },
    { Authorization: "bearer " + accessToken },
  );
}
