// TODO: finish School, add SchoolSettings and Holidays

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

// TODO: document all of this and related functions
export class School {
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
  constructor(
    public id: number,
    public sectionName: string,
    public name: string,
    public active: boolean,
    public fictive: boolean,
  ) {}
}

export class SchoolDegree {
  constructor(
    public name: string,
  ) {}
}

export class SchoolEducationAuthority {
  constructor(
    public tenantId: number,
    public fase: number,
    public name: string,
  ) {}
}

export class SchoolEstablishment {
  constructor(
    public fase: number,
    public name: string,
  ) {}
}

export class SchoolSection {
  constructor(
    public active: boolean,
    public degreeName: string,
    public name: string,
  ) {}
}
