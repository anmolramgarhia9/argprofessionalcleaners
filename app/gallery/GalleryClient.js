"use client";
import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";

const BLUR_PLACEHOLDER = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPjxyZWN0IHdpZHRoPSI4IiBoZWlnaHQ9IjgiIGZpbGw9IiNlNWU3ZWIiLz48L3N2Zz4=";

const TABS = ["All", "Bathrooms", "Kitchens", "Flooring", "Cabinets", "Other"];

export default function GalleryClient({ photos }) {
  const [activeTab, setActiveTab] = useState("All");
  const [visibleCount, setVisibleCount] = useState(8);

  // Filter photos based on active tab
  const filteredPhotos = useMemo(() => {
    return photos.filter((p) => {
      if (activeTab === "All") return true;
      if (activeTab === "Bathrooms") {
        return p.category === "Bathroom" || p.category === "Bathroom Detail";
      }
      if (activeTab === "Kitchens") {
        return p.category === "Kitchen Detail";
      }
      if (activeTab === "Flooring") {
        return p.category === "Flooring";
      }
      if (activeTab === "Cabinets") {
        return p.category === "Cabinets";
      }
      if (activeTab === "Other") {
        return p.category === "Laundry" || p.category === "Living Spaces";
      }
      return true;
    });
  }, [photos, activeTab]);

  // Reset pagination when active tab changes
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setVisibleCount(8); // Reset to show first 8 items of the new category
  };

  const showMore = () => {
    setVisibleCount((prev) => prev + 8);
  };

  const visiblePhotos = filteredPhotos.slice(0, visibleCount);
  const hasMore = filteredPhotos.length > visibleCount;

  return (
    <div className="gallery-container">
      {/* Category Filter Tabs */}
      <div className="gallery-tabs">
        {TABS.map((tab) => {
          const count = photos.filter((p) => {
            if (tab === "All") return true;
            if (tab === "Bathrooms") return p.category === "Bathroom" || p.category === "Bathroom Detail";
            if (tab === "Kitchens") return p.category === "Kitchen Detail";
            if (tab === "Flooring") return p.category === "Flooring";
            if (tab === "Cabinets") return p.category === "Cabinets";
            if (tab === "Other") return p.category === "Laundry" || p.category === "Living Spaces";
            return false;
          }).length;

          if (count === 0 && tab !== "All") return null;

          return (
            <button
              key={tab}
              onClick={() => handleTabChange(tab)}
              className={`gallery-tab-btn${activeTab === tab ? " active" : ""}`}
            >
              {tab}
              <span className="tab-count">{count}</span>
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div className="gallery-grid">
        {visiblePhotos.map((p, i) => (
          <figure key={i} className="gallery-grid-item reveal in-view">
            <Image
              src={p.src}
              alt={`${p.category} — ${p.caption}, Brisbane`}
              fill
              sizes="(max-width: 540px) 50vw, (max-width: 900px) 50vw, 33vw"
              style={{ objectFit: "cover" }}
              className="gallery-img"
              priority={i < 4}
              placeholder="blur"
              blurDataURL={BLUR_PLACEHOLDER}
            />
            <figcaption>
              <span>{p.category}</span>
              <p>{p.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Empty State */}
      {filteredPhotos.length === 0 && (
        <div className="gallery-empty">
          <p>No results found for this category.</p>
        </div>
      )}

      {/* Load More Button */}
      {hasMore && (
        <div className="gallery-actions-wrap">
          <button onClick={showMore} className="btn-gallery-more">
            Show More Results
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19"></line>
              <line x1="5" y1="12" x2="19" y2="12"></line>
            </svg>
          </button>
        </div>
      )}

      {/* Call to Action Button */}
      <div className="gallery-cta-block">
        <Link href="/book" className="btn-primary">
          Get a quote for your property
        </Link>
      </div>
    </div>
  );
}
