import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@workspace/ui/components/table"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import AverageStarsBadge from "@workspace/ui/components/average-stars-badge"
import TownhallBadge from "@workspace/ui/components/townhall-badge"
import StatisticsTable from "@workspace/ui/components/statistics-table"
import { Star, TriangleExclamationPoint } from "lucide-react"
import { getMemberStatistics } from "@/api"
import { Match, Result } from "effect"
import { notFound } from "next/navigation"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@workspace/ui/components/empty"
import { Button } from "@workspace/ui/components/button"

export default async function Page({
  params,
}: {
  params: Promise<{
    id: string
  }>
}) {
  const { id } = await params

  const result = await getMemberStatistics(id)

  if (Result.isFailure(result)) {
    return Match.value(result.failure).pipe(
      Match.tag("MemberNotFoundError", () => notFound()),
      Match.orElse(() => (
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <TriangleExclamationPoint />
            </EmptyMedia>
            <EmptyTitle>Something went wrong</EmptyTitle>
            <EmptyDescription>
              We couldn&apos;t retrieve this member&apos;s statistics.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button variant="link">Back to members</Button>
          </EmptyContent>
        </Empty>
      ))
    )
  }

  const member = result.success

  return (
    <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-4">
      <div className="grid content-start gap-4">
        <Card className="shadow-md">
          <CardHeader>
            <CardDescription className="flex items-center justify-between">
              <span>Member</span>
              <span>Accounts</span>
            </CardDescription>
            <CardTitle className="flex items-center justify-between font-bold tabular-nums">
              <span>{member.globalName || member.username}</span>
              <span>{member.players.length}</span>
            </CardTitle>
          </CardHeader>
        </Card>
        <Card className="shadow-md">
          <CardHeader>
            <CardDescription className="flex items-center justify-between">
              <span>Participations</span>
              <span>Average</span>
            </CardDescription>
            <CardTitle className="flex items-center justify-between font-bold tabular-nums">
              {member.statistics.participations}
              <AverageStarsBadge average={member.statistics.average} />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <StatisticsTable statistics={member.statistics} />
          </CardContent>
        </Card>
      </div>
      <Card className="shadow-md md:col-span-3">
        <CardHeader>
          <CardDescription>Statistics</CardDescription>
          <CardTitle className="font-bold">
            {member.globalName || member.username}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-hidden rounded-md border">
            <Table>
              <TableHeader className="bg-muted">
                <TableRow>
                  <TableHead className="w-32 font-bold">Name</TableHead>
                  <TableHead className="w-32 text-right font-bold">
                    Townhall
                  </TableHead>
                  <TableHead className="w-32 text-right font-bold">
                    Participations
                  </TableHead>
                  <TableHead className="w-32 text-right font-bold">
                    Wars
                  </TableHead>
                  <TableHead className="w-32 text-right font-bold">
                    Stars
                  </TableHead>
                  <TableHead className="w-32 text-right font-bold">
                    Destruction
                  </TableHead>
                  <TableHead className="w-32 text-right font-bold">
                    Average
                  </TableHead>
                  <TableHead className="w-32 text-right font-bold">
                    Missed
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {member.players.map((player, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {player.name}
                        {player.isPrimary && (
                          <Star className="size-3 fill-muted-foreground text-muted-foreground" />
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <TownhallBadge townhall={player.townhall} />
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {player.statistics.participations}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {player.statistics.wars}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {player.statistics.stars}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {player.statistics.destruction}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      <AverageStarsBadge average={player.statistics.average} />
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {player.statistics.missed > 0 && player.statistics.missed}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
