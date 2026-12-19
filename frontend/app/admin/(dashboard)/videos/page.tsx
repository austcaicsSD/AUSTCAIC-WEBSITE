import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "../../_components/PageHeader";
import { Card } from "../../_components/Card";
import { Table, Th, Td } from "../../_components/Table";
import { EmptyState } from "../../_components/EmptyState";
import { LinkButton } from "../../_components/Button";
import { Input, Select } from "../../_components/Field";
import { DeleteVideoButton } from "./_components/DeleteVideoButton";
import { FilterSubmit } from "./_components/FilterSubmit";
import {
  VIDEO_SEGMENTS,
  VIDEO_SEGMENT_LABELS,
} from "@/lib/validation/videos";

export default async function AdminVideosListPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; segment?: string }>;
}) {
  const { q = "", segment = "" } = await searchParams;
  const segmentFilter = (VIDEO_SEGMENTS as readonly string[]).includes(segment)
    ? (segment as (typeof VIDEO_SEGMENTS)[number])
    : null;

  const where: Prisma.ResourceVideoWhereInput = {};
  if (q) where.title = { contains: q, mode: "insensitive" };
  if (segmentFilter) where.segment = segmentFilter;

  const [videos, bySegment] = await Promise.all([
    prisma.resourceVideo.findMany({
      where,
      orderBy: [{ segment: "asc" }, { orderIndex: "asc" }, { createdAt: "desc" }],
    }),
    prisma.resourceVideo.groupBy({ by: ["segment"], _count: { _all: true } }),
  ]);

  const countFor = new Map(bySegment.map((r) => [r.segment, r._count._all]));
  const filtered = Boolean(q || segmentFilter);

  return (
    <>
      <PageHeader
        title="Resource Videos"
        description="YouTube videos shown on the public Resources page, grouped by segment."
        action={<LinkButton href="/admin/videos/new">Add video</LinkButton>}
      />

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {VIDEO_SEGMENTS.map((s) => (
          <Card key={s} className="p-5">
            <p className="text-[11px] font-black uppercase tracking-[0.18em] text-gray-500">
              {VIDEO_SEGMENT_LABELS[s]}
            </p>
            <p className="mt-2 bg-gradient-to-r from-brandBlue to-brandPurple bg-clip-text text-4xl font-black tracking-tight text-transparent">
              {countFor.get(s) ?? 0}
            </p>
          </Card>
        ))}
      </div>

      <form
        method="get"
        className="mb-6 flex flex-wrap items-end gap-3 rounded-[1.75rem] border border-white/60 bg-white/70 p-5 backdrop-blur-2xl shadow-[0_15px_40px_rgba(0,0,0,0.04)]"
      >
        <div className="min-w-56 flex-1">
          <label htmlFor="q" className="mb-1.5 block text-sm font-bold text-gray-900">
            Search
          </label>
          <Input id="q" name="q" type="search" defaultValue={q} placeholder="Video title" />
        </div>

        <div className="min-w-48">
          <label htmlFor="segment" className="mb-1.5 block text-sm font-bold text-gray-900">
            Segment
          </label>
          <Select id="segment" name="segment" defaultValue={segmentFilter ?? ""}>
            <option value="">All segments</option>
            {VIDEO_SEGMENTS.map((s) => (
              <option key={s} value={s}>
                {VIDEO_SEGMENT_LABELS[s]}
              </option>
            ))}
          </Select>
        </div>

        <FilterSubmit />
        {filtered && (
          <LinkButton href="/admin/videos" variant="ghost">
            Clear
          </LinkButton>
        )}
      </form>

      {videos.length === 0 ? (
        <Card>
          <EmptyState
            title={filtered ? "No videos match that filter" : "No videos yet"}
            description={
              filtered
                ? "Try a different search, or clear the filter."
                : "Add the first YouTube video to the Resources page."
            }
            action={
              filtered ? (
                <LinkButton href="/admin/videos" variant="secondary">
                  Clear filters
                </LinkButton>
              ) : (
                <LinkButton href="/admin/videos/new">Add video</LinkButton>
              )
            }
          />
        </Card>
      ) : (
        <Card>
          <Table>
            <thead>
              <tr>
                <Th className="w-32">Thumbnail</Th>
                <Th>Title</Th>
                <Th>Segment</Th>
                <Th className="w-16">Order</Th>
                <Th className="w-40 text-right">Actions</Th>
              </tr>
            </thead>
            <tbody>
              {videos.map((video) => (
                <tr key={video.id} className="transition-colors hover:bg-white/60">
                  <Td>
                    <a
                      href={video.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open "${video.title}" on YouTube`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={video.imageUrl ?? video.thumbnailUrl}
                        alt=""
                        loading="lazy"
                        className="aspect-video w-28 rounded-lg bg-gray-900 object-cover"
                      />
                    </a>
                  </Td>
                  <Td className="max-w-md">
                    <span className="line-clamp-2 font-black tracking-tight text-gray-950">
                      {video.title}
                    </span>
                    {video.channelName && (
                      <span className="mt-0.5 block text-xs font-bold text-gray-500">
                        {video.channelName}
                      </span>
                    )}
                  </Td>
                  <Td className="whitespace-nowrap text-gray-500">
                    {VIDEO_SEGMENT_LABELS[video.segment]}
                  </Td>
                  <Td className="tabular-nums text-gray-400">{video.orderIndex}</Td>
                  <Td className="text-right">
                    <div className="flex justify-end gap-1">
                      <LinkButton
                        href={`/admin/videos/${video.id}`}
                        variant="secondary"
                        size="sm"
                      >
                        Edit
                      </LinkButton>
                      <DeleteVideoButton id={video.id} title={video.title} />
                    </div>
                  </Td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card>
      )}
    </>
  );
}
