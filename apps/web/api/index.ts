import { ApiClient, type Client } from "@workspace/api/client"
import { Effect, ManagedRuntime } from "effect"

const runtime = ManagedRuntime.make(ApiClient.layer)

export const api = <A, E>(request: (client: Client) => Effect.Effect<A, E>) =>
  runtime.runPromise(
    ApiClient.use((client) => request(client).pipe(Effect.result))
  )

export const getMemberStatistics = (id: string) =>
  api((client) =>
    client.members.getMemberStatistics({
      params: { id },
    })
  )
