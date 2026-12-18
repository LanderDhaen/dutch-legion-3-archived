import { Schema } from "effect"
import {
  HttpApi,
  HttpApiEndpoint,
  HttpApiGroup,
  HttpApiSchema,
} from "effect/http-api"
import { InternalServerError } from "effect/http-api/HttpApiError"

const Member = Schema.Struct({
  id: Schema.String,
  username: Schema.String,
  globalName: Schema.NullOr(Schema.String),
})

const Statistics = Schema.Struct({
  participations: Schema.Finite,
  wars: Schema.Finite,
  stars: Schema.Finite,
  destruction: Schema.Finite,
  average: Schema.Finite,
  missed: Schema.Finite,
})

const Player = Schema.Struct({
  tag: Schema.String,
  name: Schema.String,
  townhall: Schema.Finite,
  isPrimary: Schema.Boolean,
  statistics: Statistics,
})

const MemberWithStatistics = Schema.Struct({
  ...Member.fields,
  statistics: Statistics,
  players: Schema.Array(Player),
})

export type Member = typeof Member.Type
export type Statistics = typeof Statistics.Type
export type Player = typeof Player.Type
export type MemberWithStatistics = typeof MemberWithStatistics.Type

export class MemberNotFoundError extends Schema.TaggedError<
  MemberNotFoundError,
  { readonly brand: unique symbol }
>()("MemberNotFoundError", {
  message: Schema.String,
}) {}

export const memberApi = HttpApiGroup.make("members").add(
  HttpApiEndpoint.get("getMemberStatistics", "/members/:id/statistics", {
    params: Schema.Struct({
      id: Schema.String,
    }),
    success: MemberWithStatistics,
    error: [MemberNotFoundError.pipe(HttpApiSchema.status(404))],
  })
)

export const api = HttpApi.make("api").add(memberApi)
