import Link from "next/link";

interface TagCount {
  name: string;
  count: number;
}

/**
 * Horizontal tag-frequency bars. Magnitude of one measure → single hue,
 * direct-labeled values (no tooltip layer needed on a labeled bar list).
 */
export function TagBars({ tags, linkBase = "/entries?tag=" }: { tags: TagCount[]; linkBase?: string }) {
  const max = Math.max(...tags.map((t) => t.count), 1);
  if (tags.length === 0) return <p className="empty">No tags used yet.</p>;
  return (
    <div>
      {tags.map((t) => (
        <div
          key={t.name}
          style={{ display: "grid", gridTemplateColumns: "minmax(90px, 160px) 1fr 34px", gap: 10, alignItems: "center", padding: "3px 0" }}
        >
          <Link
            href={`${linkBase}${encodeURIComponent(t.name)}`}
            className="small"
            style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}
          >
            {t.name}
          </Link>
          <div style={{ background: "var(--chip-bg)", borderRadius: 4, height: 14 }}>
            <div
              style={{
                width: `${(t.count / max) * 100}%`,
                minWidth: t.count > 0 ? 4 : 0,
                height: "100%",
                background: "#2a78d6",
                borderRadius: 4,
              }}
            />
          </div>
          <span className="small num" style={{ color: "var(--ink-2)", textAlign: "right" }}>
            {t.count}
          </span>
        </div>
      ))}
    </div>
  );
}
