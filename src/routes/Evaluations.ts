import { BASE_URL, USER_EVALUTATIONS } from "../rest/endpoints";
import { RestManager } from "../rest/RESTManager";
import { Evaluation } from "../structures/Evaluations";

const manager = new RestManager(BASE_URL());

export async function GetEvaluations(
  schoolId: string,
  userId: string,
  accessToken: string,
  year: number,
) {
  return await manager.get<Evaluation[]>(
    USER_EVALUTATIONS(schoolId, userId),
    { year: year },
    { Authorization: "bearer " + accessToken },
  );
}
