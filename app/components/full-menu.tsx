import Reveal from "./reveal";
import { MenuPhotoFrame } from "./menu-photo-frame";
import type { FullMenuItem, MenuCategory, MenuTag } from "./home-data";

const TAG_STYLE: Record<MenuTag, string> = {
  New: "bg-mocha/10 text-mocha",
  Bestseller: "bg-espresso/10 text-espresso",
  Iced: "bg-latte/40 text-espresso",
  Hot: "bg-espresso/10 text-espresso",
};

function ItemCard({
  item,
  tone,
}: {
  item: FullMenuItem;
  tone: MenuCategory["tone"];
}) {
  return (
    <div className="group flex h-full flex-col">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
        <MenuPhotoFrame
          name={item.name}
          tone={tone}
          className="transition-transform duration-300 ease-out group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col gap-2 pt-3">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-semibold text-espresso">{item.name}</h3>
          {item.price && (
            <span className="shrink-0 text-sm font-semibold text-espresso">{item.price}</span>
          )}
        </div>

        {item.tags && item.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide uppercase ${TAG_STYLE[tag]}`}
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {item.description && (
          <p className="text-sm leading-snug text-black/60">{item.description}</p>
        )}

        {item.sizes && (
          <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1">
            {item.sizes.map((size) => (
              <div key={size.label} className="flex items-baseline gap-1.5 text-sm">
                <span className="text-black/40">{size.label}</span>
                <span className="font-semibold text-espresso">{size.price}</span>
              </div>
            ))}
          </div>
        )}

        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          className="group/cart mt-auto flex w-fit items-center gap-1.5 overflow-hidden rounded-full border border-espresso/25 px-3 py-1.5 text-xs font-bold tracking-wide text-espresso uppercase transition-colors duration-150 group-hover:border-espresso group-hover:bg-espresso group-hover:text-white"
        >
          <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 shrink-0" fill="none">
            <path
              d="M5 6h12l-1.2 7.2a1.5 1.5 0 0 1-1.48 1.3H7.68a1.5 1.5 0 0 1-1.48-1.3L5 6Z"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            <path d="M7.5 6V5a2.5 2.5 0 0 1 5 0v1" stroke="currentColor" strokeWidth="1.4" />
          </svg>
          Add to cart
        </button>
      </div>
    </div>
  );
}

export default function FullMenu({
  categories,
  query = "",
}: {
  categories: MenuCategory[];
  query?: string;
}) {
  const q = query.trim().toLowerCase();
  const visible = q
    ? categories
        .map((category) => ({
          ...category,
          items: category.items.filter(
            (item) =>
              item.name.toLowerCase().includes(q) ||
              item.description?.toLowerCase().includes(q)
          ),
        }))
        .filter((category) => category.items.length > 0)
    : categories;

  if (q && visible.length === 0) {
    return (
      <div className="mx-auto max-w-[1000px] px-6 py-20 text-center text-black/50 sm:px-10">
        No dishes match &ldquo;{query}&rdquo;.
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10 sm:py-20 lg:px-16">
      {visible.map((category, i) => (
        <section key={category.id} id={category.id}>
          <Reveal variant="heading-rise">
            <h2 className="text-3xl font-extrabold tracking-tight text-espresso sm:text-4xl">
              {category.label}
            </h2>
          </Reveal>

          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-12 lg:grid-cols-4">
            {category.items.map((item) => (
              <ItemCard key={item.name} item={item} tone={category.tone} />
            ))}
          </div>

          {i < visible.length - 1 && <div className="h-16 sm:h-20" aria-hidden />}
        </section>
      ))}
    </div>
  );
}
