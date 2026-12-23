/**
 * A schedule is a little stucture containing a period of an hourtable and a label for it
 *
 * @param hour - The hour of the schedule
 * @param name - The name of the schedule
 */
export class Schedule {
  constructor(
    public hour: string,
    public label: string,
  ) {}
}

export class School {
  /**
   *
   * @param activeSchoolYear - The actual school year
   * @param address - The address of the schoo
   * @param administrationAttendanceAPIIntegrationEnabled
   * @param cabangaLite - If the school uses Cabanga Lite
   * @param classes - An array of all the classes
   * @param degrees - An array of all the degrees
   * @param educationAuthority - Infos about the education authority of the school
   * @param elementarySchool - If the school is an elementay school
   * @param followFWBHolidays - If the school follows holydays of the fédération Wallonie-Bruxelle
   * @param googleIntegration - If the school has the Google integration
   * @param id - The id of the school (useful in requests that ask for schoolId)
   * @param logoLink - The link to the logo
   * @param microsoftIntegration - If the school has the Microsoft integration
   * @param name - The name of the school
   * @param schoolEstablishments - Establishments associated with the school
   * @param sections - A list of the sections
   * @param smsCommunicationDisabled - If sms communications are disabled
   * @param staffMemberHorizonSynchronizationEnabled - If Horizon sync is enabled for the staff member
   * @param studentHorizonImportCompleted - idk
   * @param studentHorizonSynchronizationEnabled - If Horizon sync is enabled for the students
   */
  constructor(
    public activeSchoolYear: number,
    public address: SchoolAddress,
    public administrationAttendanceAPIIntegrationEnabled: boolean,
    public cabangaLite: boolean,
    public classes: SchoolClass[],
    public degrees: SchoolDegree[],
    public educationAuthority: SchoolEducationAuthority,
    public elementarySchool: boolean,
    public followFWBHolidays: boolean,
    public googleIntegration: boolean,
    public id: string,
    public logoLink: string,
    public microsoftIntegration: boolean,
    public name: string,
    public schoolEstablishments: SchoolEstablishment[],
    public sections: SchoolSection[],
    public smsCommunicationDisabled: boolean,
    public staffMemberHorizonSynchronizationEnabled: boolean,
    public studentHorizonImportCompleted: boolean,
    public studentHorizonSynchronizationEnabled: boolean,
  ) {}
}

export class SchoolAddress {
  /**
   *
   * @param city - The city of the school
   * @param street - The street of the school
   * @param houseNumber - The number of the school in the street
   * @param boxNumber - The box number of the school (if applicable)
   * @param postalCode - The postal code of the school
   * @param country - The country of the school
   */
  constructor(
    public city: string,
    public street: string,
    public houseNumber: string,
    public boxNumber: string | null,
    public postalCode: string,
    public country: string | null,
  ) {}
}

export class SchoolClass {
  /**
   *
   * @param id - The id of the class
   * @param sectionName - The section associated with the class
   * @param name - The name of the class
   * @param active - If the class is curently active
   * @param fictive - If the class is fictionnal
   */
  constructor(
    public id: number,
    public sectionName: string,
    public name: string,
    public active: boolean,
    public fictive: boolean,
  ) {}
}

export class SchoolDegree {
  /**
   *
   * @param name - The name of the degree
   */
  constructor(public name: string) {}
}

/**
 * Infos about the education authority
 */
export class SchoolEducationAuthority {
  /**
   *
   * @param tenantId - Microsoft tenant ID? In my case, I see 1234 which seems to be a placeholder
   * @param fase - The FASE number (id assigned by the FWB)
   * @param name - The name of the education authority
   */
  constructor(
    public tenantId: number,
    public fase: number,
    public name: string,
  ) {}
}

export class SchoolEstablishment {
  /**
   *
   * @param fase - The FASE number (id assigned by the FWB)
   * @param name - The name of the school establishment
   */
  constructor(
    public fase: number,
    public name: string,
  ) {}
}

export class SchoolSection {
  /**
   *
   * @param active - If the section is active
   * @param degreeName - The degree containing the section
   * @param name - The name of the section
   */
  constructor(
    public active: boolean,
    public degreeName: string,
    public name: string,
  ) {}
}

/**
 * The way the Cabanga stores settings about the school
 */
export class SchoolSetting {
  /**
   *
   * @param key The setting
   * @param type The type of the setting. It defines which value you should watch for:
   * - If it is `"TOGGLE"`, then `enabled` will contain the value
   * - If it is `"NUMBER"`, then `numbericValue` will contain the value
   * - If it is `"DATE_WITHIN_SCHOOL_YEAR"`, then `dateWithinSchoolYear` will contain the value
   * @param enabled If the param is a `TOGGLE`, this will change
   * @param numericValue If the param is a `NUMBER`, this will change
   * @param dateWithinSchoolYear If the param is a `DATE_WITHIN_SCHOOL_YEAR`, this will change
   */
  constructor(
    public key: string,
    public type: "TOGGLE" | "NUMBER" | "DATE_WITHIN_SCHOOL_YEAR",
    public enabled: boolean | null,
    public numericValue: number | null,
    public dateWithinSchoolYear: string | null,
  ) {}
}

/**
 * This represents one day of an holiday
 */
export class Holiday {
  /**
   *
   * @param id - The ID of the holiday (different for each day)
   * @param schoolId - The id of the school, may be empty for some reason
   * @param establishmentFase - The fase of the establishment
   * @param classId - The type is an assumption, because, i don't have holidays with that
   * @param date - The day of the holiday
   * @param description - The name of the holiday
   * @param am - If it is applicable to the first part of the day
   * @param pm - If it is applicable to the second part of the day
   * @param administrationId - The ID of the administration? This is an assumption, I don't have any holidays with that
   */
  constructor(
    public id: string,
    public schoolId: string | null,
    public establishmentFase: null | number,
    public classId: null | any, // eslint-disable-line @typescript-eslint/no-explicit-any
    public date: string,
    public description: string | null,
    public am: boolean,
    public pm: boolean,
    public administrationId: null | any, // eslint-disable-line @typescript-eslint/no-explicit-any
  ) {}
}
