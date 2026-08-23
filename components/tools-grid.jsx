'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import {ICON_COLORS} from './tool-icons';
import { tools } from '@/lib/tools';
import { getToolCategories, getToolsByCategory } from '@/lib/tools-api';
import {
  FileType2, FileSpreadsheet, Presentation, Image, Layers, FileText, BookOpen, Apple,
  Newspaper, Stethoscope, FileImage, Images, FileCheck2, Combine, Scissors, Lock, KeyRound,
  Highlighter, FileDown, Minimize2, XCircle, RotateCw, Wrench, Printer, Globe, Type,
  AlignLeft, Book, Smartphone, Code, FileCode, Cpu, Wand2, Bot, MessageSquare, Languages,
  PenLine, Table, Receipt, UserCheck, ArrowLeftRight, Settings, Hash, Archive, GitCompare,
  Info, SlidersHorizontal, ZapOff, Crop, RefreshCw, Shield, ShieldOff, ShieldCheck, EyeOff,
  Pen, Edit3, PenTool, Stamp, Droplets, ListOrdered, Layout, Search, ScanLine, Hand,
  Eraser, FlipHorizontal, File, MoreHorizontal, Loader2
} from 'lucide-react';

const ICON_MAP = {
  FileType2, FileSpreadsheet, Presentation, Image, Layers, FileText, BookOpen, Apple,
  Newspaper, Stethoscope, FileImage, Images, FileCheck2, Combine, Scissors, Lock, KeyRound,
  Highlighter, FileDown, Minimize2, XCircle, RotateCw, Wrench, Printer, Globe, Type,
  AlignLeft, Book, Smartphone, Code, FileCode, Cpu, Wand2, Bot, MessageSquare, Languages,
  PenLine, Table, Receipt, UserCheck, ArrowLeftRight, Settings, Hash, Archive, GitCompare,
  Info, SlidersHorizontal, ZapOff, Crop, RefreshCw, Shield, ShieldOff, ShieldCheck, EyeOff,
  Pen, Edit3, PenTool, Stamp, Droplets, ListOrdered, Layout, Search, ScanLine, Hand,
  Eraser, FlipHorizontal, File, MoreHorizontal,
};

/* ─────────────────────────────────────────────────────────────
   FreePDFConvert-style layered SVG icon
   - back doc:  pastel version of brand color
   - front doc: white with light stroke
   - badge:     brand color rounded square, letter or lucide icon
───────────────────────────────────────────────────────────── */
function hex2pastel(hex) {
  if (!hex) return '#e0e0e0';
  const h = hex.replace('#', '');
  const r = parseInt(h.slice(0,2), 16);
  const g = parseInt(h.slice(2,4), 16);
  const b = parseInt(h.slice(4,6), 16);
  // mix with white at 80%
  const mix = (c) => Math.round(c * 0.25 + 255 * 0.75);
  return `rgb(${mix(r)},${mix(g)},${mix(b)})`;
}

function LayeredDocIcon({ tool }) {
  // If tool has its own custom Icon component (the first 29 tools), use it
  if (tool.Icon) {
    return <tool.Icon />;
  }

  const brandColor = tool.color || '#777';
  const pastel = hex2pastel(brandColor);
  const letter = (tool.name || '?').replace(/^(PDF to |to PDF|PDF )/i, '').trim().charAt(0).toUpperCase();
  const LucideIcon = tool.icon ? ICON_MAP[tool.icon] : null;

  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* back doc */}
      <rect x="10" y="10" width="30" height="38" rx="4" fill={pastel} />
      {/* front doc */}
      <rect x="16" y="16" width="30" height="38" rx="4" fill="#fff" stroke="#e5e5e5" strokeWidth="1" />
      {/* brand badge */}
      <rect x="20" y="20" width="22" height="22" rx="4" fill={brandColor} />
      {/* letter inside badge */}
      <text
        x="31"
        y="36"
        textAnchor="middle"
        fontFamily="Arial, sans-serif"
        fontWeight="900"
        fontSize="13"
        fill="#fff"
      >
        {letter}
      </text>
    </svg>
  );
}

/* ─── More Tools "..." card ─── */
function MoreToolsCard({ remaining, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex min-h-[110px] w-full flex-col items-center justify-center gap-3 rounded-xl border border-[#e5e5e5] bg-white px-3 py-5 text-center transition-all hover:-translate-y-0.5 hover:shadow-md hover:border-[#ccc] cursor-pointer"
    >
      <div className="flex size-16 items-center justify-center">
        <MoreHorizontal size={28} color="#aaa" />
      </div>
      <span
        className="text-[13px] text-[#888] group-hover:text-[#555]"
        
      >
        Tools
      </span>
    </button>
  );
}

/* ─── Single tool card ─── */
function ToolCard({ tool, isActive }) {
  const brandColor = ICON_COLORS[tool.slug] || tool.color || "#777";


  return (
   
    <Link
      href={`/${tool.slug}`}
      className={[
        'group flex min-h-[110px] w-full flex-col items-center justify-center gap-3 rounded-xl border px-3 py-5 text-center transition-all hover:-translate-y-0.5 hover:shadow-md',
        isActive ? 'border-[2px] shadow-sm' : 'hover:border-[#ccc]',
      ].join(' ')}
      style={{
        borderColor: isActive ? brandColor : `${brandColor}30`,
        backgroundColor: isActive ? `${brandColor}10` : `${brandColor}04`,
      }}
    >
      {/* icon */}
      <div className="flex size-16 items-center justify-center">
        <LayeredDocIcon tool={tool} />
      </div>
      {/* label */}
      <span
        className={[
          'text-[13px] leading-snug transition-colors',
          isActive ? 'font-semibold' : 'text-[#333] group-hover:text-[#111]',
        ].join(' ')}
        style={{ fontFamily: "'Segoe UI', system-ui, sans-serif", ...(isActive ? { color: brandColor } : {}) }}
      >
        {tool.name}
      </span>
    </Link>
  );
}

/* ─── Category Bar ─── */
function CategoryBar({ categories, active, onSelect, loading }) {
  if (!categories || categories.length === 0) return null;
  return (
    <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
      <button
        onClick={() => onSelect("all")}
        className={`rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${
          active === "all"
            ? "bg-[#D24726] text-white"
            : "border border-[#e5e5e5] bg-white text-[#666] hover:border-[#D24726] hover:text-[#D24726]"
        }`}
      >
        All Tools
      </button>
      {loading && (
        <Loader2 className="size-4 animate-spin text-[#D24726]" />
      )}
      {categories.map((cat) => {
        const name = typeof cat === "string" ? cat : cat.name || cat.slug || cat.id;
        const label = typeof cat === "string" ? cat : cat.label || cat.name || name;
        return (
          <button
            key={name}
            onClick={() => onSelect(name)}
            className={`rounded-full px-4 py-2 text-[13px] font-semibold capitalize transition-colors ${
              active === name
                ? "bg-[#D24726] text-white"
                : "border border-[#e5e5e5] bg-white text-[#666] hover:border-[#D24726] hover:text-[#D24726]"
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

/* ─── Main export ─── */
export function ToolsGrid({ heading, currentSlug, slugs, enableCategories = false ,theme}) {
  const [visibleCount, setVisibleCount] = useState(15);
  const [apiCategories, setApiCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [apiTools, setApiTools] = useState(null);
  const [loadingCategories, setLoadingCategories] = useState(false);
  const [loadingTools, setLoadingTools] = useState(false);

const primaryColor = theme?.primary || "#D24726";


  // Fetch categories from API if enabled
  useEffect(() => {
    if (!enableCategories) return;
    let cancelled = false;
    setLoadingCategories(true);
    getToolCategories()
      .then((data) => {
        if (!cancelled) {
          setApiCategories(Array.isArray(data) ? data : data?.results || []);
        }
      })
      .catch(() => {
        // Fallback to static categories
        if (!cancelled) {
          const staticCats = [...new Set(tools.map((t) => t.category).filter(Boolean))];
          setApiCategories(staticCats);
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingCategories(false);
      });
    return () => { cancelled = true; };
  }, [enableCategories]);

  // Fetch tools when category changes
  useEffect(() => {
    if (!enableCategories) return;
    let cancelled = false;
    if (activeCategory === "all") {
      setApiTools(null);
      return;
    }
    setLoadingTools(true);
    getToolsByCategory(activeCategory)
      .then((data) => {
        if (!cancelled) {
          const apiResults = Array.isArray(data) ? data : data?.results || [];
          setApiTools(apiResults);
        }
      })
      .catch(() => {
        if (!cancelled) {
          // Fallback: filter static tools by category
          setApiTools(tools.filter((t) => t.category === activeCategory));
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingTools(false);
      });
    return () => { cancelled = true; };
  }, [activeCategory, enableCategories]);

  const displayTools = useMemo(() => {
    // If using API tools for a specific category, merge with static data for icons
    if (apiTools && activeCategory !== "all") {
      return apiTools.map((apiTool) => {
        // Try to find matching static tool for icon/color
        const staticMatch = tools.find(
          (t) => t.slug === apiTool.slug || t.name?.toLowerCase() === apiTool.name?.toLowerCase()
        );
        return { ...staticMatch, ...apiTool };
      });
    }
    // Default: use static tools (preserves existing behavior)
    return tools;
  }, [apiTools, activeCategory]);

  const filteredTools = useMemo(() => {
    // If slugs provided, show those + fill rest from all tools (for related tools section)
    // If no slugs, show all tools (homepage / tools page)
    return displayTools;
  }, [displayTools]);

  const visible = filteredTools.slice(0, visibleCount);
  const hasMore = filteredTools.length > visibleCount;
  const remaining = filteredTools.length - visibleCount;
 const brandColor =
    ICON_COLORS[currentSlug] ||
    tools.find((tool) => tool.slug === currentSlug)?.color ||
    "#D24726";
  return (
    <section className="mx-auto max-w-[1200px] bg-white px-5 py-14">
      {heading && (
        <h2
          className="mb-8 text-center text-[26px] font-bold" style={{ color: primaryColor }}
          
        >
          {heading}
        </h2>
      )}
      {enableCategories && (
        <CategoryBar
          categories={apiCategories}
          active={activeCategory}
          onSelect={setActiveCategory}
          loading={loadingCategories || loadingTools}
        />
      )}
      {loadingTools ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="size-6 animate-spin text-[#D24726]" />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 cursor-pointer">
            {visible.map((tool) => (
              <ToolCard
                key={tool.slug || tool.id}
                tool={tool}
                isActive={tool.slug === currentSlug}
              />
            ))}
            {hasMore && (
              <MoreToolsCard
                remaining={remaining}
                onClick={() => setVisibleCount((n) => n + 15)}
              />
            )}
          </div>
        </>
      )}
    </section>
  );
}

export default ToolsGrid;
