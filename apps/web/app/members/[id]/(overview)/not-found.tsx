import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@workspace/ui/components/empty"
import Link from "next/link"

export default function NotFound() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyTitle>Oops, something went wrong</EmptyTitle>
        <EmptyDescription>
          The member you&apos;re looking for doesn&apos;t exist.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <EmptyDescription>
          <Link href="/">View the dashboard</Link>
        </EmptyDescription>
      </EmptyContent>
    </Empty>
  )
}
