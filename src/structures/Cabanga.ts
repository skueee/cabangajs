import { AuthRefresh } from "../routes/Auth";
import { GetAssignmentsList } from "../routes/Diary";
import { GetRemarksList } from "../routes/Remarks";
import { Attribution } from "./Attribution";
import {
  GetSchedules,
  GetPublicMessage,
  GetSchool,
  GetSchoolSettings,
  GetSchoolHolidays,
} from "../routes/School";
import {
  GetLessons,
  GetProfiles,
  GetStudentSchedule,
  GetStudent,
} from "../routes/User";
import { GetEvaluations } from "../routes/Evaluations";
import { GetAbsences } from "../routes/Absences";
import { CabangaOptions, RefreshedTokens } from "../types/Options";
import { RestManager } from "../rest/RESTManager";
import { BASE_URL } from "../rest/endpoints";

/**
 * The main class
 *
 * @param accessToken - The access token to access the info. If you set it to "", and set `accessTokenExpiration` to 0, it will update.
 * @param accessTokenExpiration - The epoch at which the token expires.
 * @param refreshToken - The refresh token, to get a new access token.
 * @param refreshURL - The URL to call to get a new token
 * @param userId - The id of the student
 * @param schoolId - The id of the student's school
 * @param options - Additional options
 */
export class Cabanga {
  private manager: RestManager;

  constructor(
    public accessToken: string,
    protected accessTokenExpiration: number,
    public refreshToken: string,
    public refreshURL: string,
    public userId: string,
    public schoolId: string,
    public options?: CabangaOptions,
  ) {
    this.manager = new RestManager(BASE_URL(), options?.userAgent);
  }

  /**
   * Create a Cabanga oject from a refresh token
   */
  static async fromRefreshToken(
    refreshToken: string,
    options?: CabangaOptions,
  ) {
    const manager = new RestManager(BASE_URL());

    const tokens = await AuthRefresh(
      "https://login.scolares.be/auth/realms/horizon/protocol/openid-connect/token",
      refreshToken,
    );
    const user = (await GetProfiles(tokens.access_token, manager))[0];

    return new Cabanga(
      tokens.access_token,
      Date.now() + tokens.expires_in * 1000,
      tokens.refresh_token,
      "https://login.scolares.be/auth/realms/horizon/protocol/openid-connect/token",
      user.id.toString(),
      user.schoolId,
      options,
    );
  }

  /**
   * Called when needing to refresh the access token
   *
   * @returns If it succeeded
   */
  async refreshAccessToken(): Promise<boolean> {
    if (!this.refreshToken) {
      throw new Error("No refresh token available. Please authenticate again.");
    }
    if (Date.now() >= this.accessTokenExpiration) {
      const response = await AuthRefresh(this.refreshURL, this.refreshToken);
      this.accessToken = response.access_token;
      this.refreshToken = response.refresh_token;
      this.accessTokenExpiration = Date.now() + response.expires_in * 1000;

      const tokens: RefreshedTokens = {
        accessToken: response.access_token,
        refreshToken: response.refresh_token ?? this.refreshToken,
        expiresAt: this.accessTokenExpiration,
      };
      if (this.options?.onTokensRefreshed) {
        await this.options.onTokensRefreshed?.(tokens);
      }
      return true;
    }
    return false;
  }

  // Diary related
  /**
   * Returns a list with the attributions in the agenda of the user
   *
   * @param from - The start date, in YYYY-MM-DD format
   * @param to - The end date, in YYYY-MM-DD format
   * @returns
   */
  async getAssignments(from: string, to: string) {
    if (!this.options?.notRefreshBeforeEachRequest) {
      await this.refreshAccessToken();
    }
    return await GetAssignmentsList(
      this.schoolId,
      this.userId,
      this.accessToken,
      this.manager,
      from,
      to,
    );
  }

  /**
   * Changes the state of an attribution. Only set the fields you need, the other ones can be undefined.
   *
   * @param attribution - An attribution (got with `getAssignments()`) to change the data of
   * @param completed - If the attribution is completed
   * @param remark - A note for the attribution
   * @returns the updated version of itself
   */
  async setAssignmentData(
    attribution: Attribution,
    completed: boolean | undefined = undefined,
    remark: string | undefined = undefined,
  ) {
    if (!this.options?.notRefreshBeforeEachRequest) {
      await this.refreshAccessToken();
    }
    return await attribution.setData(
      this.accessToken,
      this.manager,
      completed,
      remark,
    );
  }

  // Remarks related

  async getRemarksList(year: number) {
    if (!this.options?.notRefreshBeforeEachRequest) {
      await this.refreshAccessToken();
    }
    return await GetRemarksList(
      this.schoolId,
      this.userId,
      this.accessToken,
      this.manager,
      year,
    );
  }

  // School related

  async getSchedules(year: number) {
    if (!this.options?.notRefreshBeforeEachRequest) {
      await this.refreshAccessToken();
    }
    return await GetSchedules(
      this.schoolId,
      this.accessToken,
      this.manager,
      year,
    );
  }

  async getPublicMessage() {
    if (!this.options?.notRefreshBeforeEachRequest) {
      await this.refreshAccessToken();
    }
    return await GetPublicMessage(
      this.schoolId,
      this.accessToken,
      this.manager,
    );
  }

  async getSchool() {
    if (!this.options?.notRefreshBeforeEachRequest) {
      await this.refreshAccessToken();
    }
    return await GetSchool(this.schoolId, this.accessToken, this.manager);
  }

  async getSchoolSettings() {
    if (!this.options?.notRefreshBeforeEachRequest) {
      await this.refreshAccessToken();
    }
    return await GetSchoolSettings(
      this.schoolId,
      this.accessToken,
      this.manager,
    );
  }

  async getSchoolHolidays(year: number) {
    if (!this.options?.notRefreshBeforeEachRequest) {
      await this.refreshAccessToken();
    }
    return await GetSchoolHolidays(
      this.schoolId,
      this.accessToken,
      this.manager,
      year,
    );
  }

  // User related

  async getLessons(year: number) {
    if (!this.options?.notRefreshBeforeEachRequest) {
      await this.refreshAccessToken();
    }
    return await GetLessons(
      this.schoolId,
      this.userId,
      this.accessToken,
      this.manager,
      year,
    );
  }

  /**
   * Let you access some infos about the user
   *
   * @returns
   */
  async getUsers() {
    if (!this.options?.notRefreshBeforeEachRequest) {
      await this.refreshAccessToken();
    }
    return await GetProfiles(this.accessToken, this.manager);
  }

  async getSchedule() {
    if (!this.options?.notRefreshBeforeEachRequest) {
      await this.refreshAccessToken();
    }
    return await GetStudentSchedule(
      this.accessToken,
      this.manager,
      this.schoolId,
      this.userId,
    );
  }

  /**
   * An endpoint to get a looot of infos about the current user
   *
   * @returns
   */
  async getStudent() {
    if (!this.options?.notRefreshBeforeEachRequest) {
      await this.refreshAccessToken();
    }
    return await GetStudent(
      this.accessToken,
      this.manager,
      this.schoolId,
      this.userId,
    );
  }

  // Evaluations related

  async getEvaluations(year: number) {
    if (!this.options?.notRefreshBeforeEachRequest) {
      await this.refreshAccessToken();
    }
    return await GetEvaluations(
      this.schoolId,
      this.userId,
      this.accessToken,
      this.manager,
      year,
    );
  }

  // Absences related

  async getAbsences(year: number) {
    if (!this.options?.notRefreshBeforeEachRequest) {
      await this.refreshAccessToken();
    }
    return await GetAbsences(
      this.schoolId,
      this.userId,
      this.accessToken,
      this.manager,
      year,
    );
  }
}
