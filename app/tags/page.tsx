import { getTags } from "@/lib/data";
import { TagBars } from "@/components/TagBars";

export const dynamic = "force-dynamic";

export default async function TagsPage() {
  const tags = await getTags();
  const used = tags.filter((t) => t.count > 0);
  const unused = tags.filter((t) => t.count === 0);

  return (
    <>
      <h1 className="page-title">Tags</h1>
      <p className="page-sub">
        Frequency across the whole group. Click a tag to see its entries. New tags are created
        automatically when you type them on an entry.
      </p>
      <div className="card">
        <h2>Tag frequency</h2>
        <TagBars tags={used} />
        {unused.length > 0 && (
          <p className="small muted" style={{ marginBottom: 0 }}>
            Unused: {unused.map((t) => t.name).join(", ")}
          </p>
        )}
      </div>
    </>
  );
}
