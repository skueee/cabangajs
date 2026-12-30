import { USER_EVALUTATIONS } from "../rest/endpoints";
import { RestManager } from "../rest/RESTManager";
import { Evaluation } from "../structures/Evaluations";

export async function GetEvaluations(
  schoolId: string,
  userId: string,
  accessToken: string,
  manager: RestManager,
  year: number,
) {
  return await manager.get<Evaluation[]>(
    USER_EVALUTATIONS(schoolId, userId),
    { year: year },
    { Authorization: "bearer " + accessToken },
  );
}
