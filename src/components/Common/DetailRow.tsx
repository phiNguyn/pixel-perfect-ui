import Link from "next/link";
import React from "react";

const DetailRow = ({
  label,
  value,
  isHtml = false,
  link = false,
}: {
  label: string;
  value?: string[] | string;
  isHtml?: boolean;
  link?: any;
}) => {
  return (
    <div className="flex gap-2">
      <span className="text-muted-foreground whitespace-nowrap min-w-[80px]">
        {label}:
      </span>
      {isHtml ? (
        <span
          dangerouslySetInnerHTML={{ __html: value }}
          className="text-foreground/90"
        />
      ) : link.length > 0 ? (
        <div className="flex flex-wrap items-center gap-x-1 gap-y-0.5 text-foreground/90">
          {link.map((item, index) => (
            <div key={item.slug}>
              <Link prefetch={false} href={item.slug}>
                {item.name}
              </Link>
              {index < link.length - 1 && <span>,</span>}
            </div>
          ))}
        </div>
      ) : (
        <span className="text-foreground/90">{value}</span>
      )}
    </div>
  );
};

export default DetailRow;
