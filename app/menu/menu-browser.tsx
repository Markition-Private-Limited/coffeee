"use client";

import { useState } from "react";
import Navbar from "../components/navbar";
import PageBanner from "../components/page-banner";
import CategoryTabs from "../components/category-tabs";
import FullMenu from "../components/full-menu";
import SiteFooter from "../components/site-footer";
import type { MenuCategory } from "../components/home-data";

export default function MenuBrowser({ categories }: { categories: MenuCategory[] }) {
  const [query, setQuery] = useState("");
  const tabs = categories.map(({ id, label }) => ({ id, label }));

  return (
    <main>
      <Navbar
        stickyExtra={<CategoryTabs categories={tabs} query={query} onQueryChange={setQuery} />}
      />
      <PageBanner
        title="Our Menu"
        subtitle="Coffee, tea and food, made fresh at the counter every day."
        media={{
          type: "video",
          src: "/assets/banner/menu-banner.mp4",
          poster: "/assets/banner/menu-banner-poster.jpg",
        }}
      />
      <FullMenu categories={categories} query={query} />
      <SiteFooter />
    </main>
  );
}
