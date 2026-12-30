'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import {
  FileType2,
  FileSpreadsheet,
  Presentation,
  FileText,
  BookOpen,
  Apple,
  Newspaper,
  Stethoscope,
  FileImage,
  Images,
  FileCheck2,
  Combine,
  Scissors,
  Lock,
  KeyRound,
  Highlighter,
  FileDown,
  Minimize2,
  XCircle,
  RotateCw,
  Layers,
  Wrench,
  Printer,
  Globe,
  Type,
  AlignLeft,
  Book,
  Smartphone,
  Code,
  FileCode,
  Cpu,
  Wand2,
  Bot,
  MessageSquare,
  Languages,
  PenLine,
  Table,
  Receipt,
  UserCheck,
  ArrowLeftRight,
  Settings,
  Hash,
  Archive,
  GitCompare,
  Info,
  SlidersHorizontal,
  ZapOff,
  Crop,
  RefreshCw,
  Shield,
  ShieldOff,
  ShieldCheck,
  EyeOff,
  Pen,
  Edit3,
  PenTool,
  Stamp,
  Droplets,
  ListOrdered,
  Layout,
  Search,
  ScanLine,
  Hand,
  Eraser,
  FlipHorizontal,
  X,
  Download,
  Loader2,
  Plus,
  AlertCircle,
  File as FileIcon,
  Eye,
  Sparkles,
  Link2,
} from 'lucide-react';

import { processToolJob } from '@/lib/backend-integration';
import { getToolConfig } from '@/lib/api-config';
import { uploadFromUrl } from '@/lib/storage';

const ICON_MAP = {
  FileType2,
  FileSpreadsheet,
  Presentation,
  FileText,
  BookOpen,
  Apple,
  Newspaper,
  Stethoscope,
  FileImage,
  Images,
  FileCheck2,
  Combine,
  Scissors,
  Lock,
  KeyRound,
  Highlighter,
  FileDown,
  Minimize2,
  XCircle,
  RotateCw,
  Layers,
  Wrench,
  Printer,
  Globe,
  Type,
  AlignLeft,
  Book,
  Smartphone,
  Code,
  FileCode,
  Cpu,
  Wand2,
  Bot,
  MessageSquare,
  Languages,
  PenLine,
  Table,
  Receipt,
  UserCheck,
  ArrowLeftRight,
  Settings,
  Hash,
  Archive,
  GitCompare,
  Info,
  SlidersHorizontal,
  ZapOff,
  Crop,
  RefreshCw,
  Shield,
  ShieldOff,
  ShieldCheck,
  EyeOff,
  Pen,
  Edit3,
  PenTool,
  Stamp,
  Droplets,
  ListOrdered,
  Layout,
  Search,
  ScanLine,
  Hand,
  Eraser,
  FlipHorizontal,
  Sparkles,
  Link2,
};

function LinkChainIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#666"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M10 13a5 5 0 0 0 7.07 0l2.5-2.5a5 5 0 0 0-7.07-7.07L11 4.88" />
      <path d="M14 11a5 5 0 0 0-7.07 0l-2.5 2.5a5 5 0 0 0 7.07 7.07L13 19.12" />
    </svg>
  );
}

function ToolBadge({ icon, primaryColor }) {
  const LucideIcon = icon ? ICON_MAP[icon] : null;

  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-[10px] text-white shadow-sm"
      style={{
        backgroundColor: primaryColor,
        width: 44,
        height: 44,
      }}
    >
      {LucideIcon ? (
        <LucideIcon size={22} color="#fff" />
      ) : (
        <FileText size={22} color="#fff" />
      )}
    </span>
  );
}

function OptionField({
  optionKey,
  value,
  onChange,
  primaryColor,
  optionLabel,
  optionPlaceholder,
}) {
  const baseInput =
    'box-border w-full min-w-0 rounded-lg border border-[#ddd] px-3 py-2 text-sm text-[#333] focus:outline-none focus:border-[#aaa]';

  const [show, setShow] = useState(false);

  switch (optionKey) {
    case 'password':
    case 'user_password':
    case 'owner_password':
    case 'current_password':
    case 'new_password': {
      const labels = {
        password: 'Password',
        user_password: 'User Password',
        owner_password: 'Owner Password',
        current_password: 'Current Password',
        new_password: 'New Password',
      };

      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            {labels[optionKey]}
          </label>

          <div className="relative min-w-0">
            <input
              type={show ? 'text' : 'password'}
              value={value || ''}
              onChange={(e) => onChange(e.target.value)}
              className={`${baseInput} pr-10`}
              placeholder="Enter password"
            />

            <button
              type="button"
              onClick={() => setShow(!show)}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-[#999] hover:text-[#555]"
            >
              {show ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </button>
          </div>
        </div>
      );
    }

    case 'encryption':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Encryption
          </label>

          <select
            value={value || 'aes-256'}
            onChange={(e) => onChange(e.target.value)}
            className={baseInput}
          >
            <option value="aes-128">AES-128</option>
            <option value="aes-256">AES-256</option>
          </select>
        </div>
      );

    case 'compression_level':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Compression Level
          </label>

          <select
            value={value || 'medium'}
            onChange={(e) => onChange(e.target.value)}
            className={baseInput}
          >
            <option value="low">Low</option>
            <option value="medium">Recommended</option>
            <option value="high">High</option>
            <option value="extreme">Extreme</option>
          </select>
        </div>
      );

    case 'pages':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Page Numbers
          </label>

          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className={baseInput}
            placeholder="e.g. 1,3,5 or 2-4"
          />
        </div>
      );

    case 'optimization_level':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Optimization Level
          </label>

          <select
            value={value || 'medium'}
            onChange={(e) => onChange(e.target.value)}
            className={baseInput}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      );

    case 'quality':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Quality: {value || 80}%
          </label>

          <input
            type="range"
            min="10"
            max="100"
            value={value || 80}
            onChange={(e) => onChange(Number(e.target.value))}
            className="w-full"
            style={{ accentColor: primaryColor }}
          />
        </div>
      );

    case 'rotation':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Rotation Angle
          </label>

          <select
            value={value ?? 90}
            onChange={(e) => onChange(Number(e.target.value))}
            className={baseInput}
          >
            <option value={90}>90° Clockwise</option>
            <option value={180}>180°</option>
            <option value={270}>270° Clockwise</option>
          </select>
        </div>
      );

    case 'signature_image':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Signature Image
          </label>

          <input
            type="file"
            accept="image/png,image/jpeg,image/jpg,image/webp"
            onChange={(e) => onChange(e.target.files?.[0] || null)}
            className={`${baseInput} text-xs sm:text-sm`}
          />

          {value instanceof globalThis.File && (
            <p className="mt-1 truncate text-xs text-[#666]">
              Selected: {value.name}
            </p>
          )}
        </div>
      );

    case 'color':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Highlight Color
          </label>

          <div className="flex min-w-0 items-center gap-3">
            <input
              type="color"
              value={value || '#FFFF00'}
              onChange={(e) => onChange(e.target.value)}
              className="h-10 w-14 shrink-0 cursor-pointer rounded-lg border border-[#ddd] bg-white p-1"
            />

            <span className="min-w-0 truncate text-sm text-[#555]">
              {value || '#FFFF00'}
            </span>
          </div>
        </div>
      );

    case 'case_sensitive':
      return (
        <div
          key={optionKey}
          className="flex min-w-0 items-center justify-between gap-3 rounded-lg border border-[#eee] bg-[#fafafa] px-3 py-2"
        >
          <div className="min-w-0">
            <label className="block text-sm font-semibold text-[#444]">
              Case Sensitive
            </label>

            <p className="text-xs text-[#999]">
              Match uppercase and lowercase exactly
            </p>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={Boolean(value)}
            onClick={() => onChange(!value)}
            className="relative h-6 w-11 shrink-0 rounded-full transition-colors"
            style={{
              backgroundColor: value ? primaryColor : '#d1d5db',
            }}
          >
            <span
              className="absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-transform"
              style={{
                left: value ? '24px' : '4px',
              }}
            />
          </button>
        </div>
      );

    case 'split_mode':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Split Mode
          </label>

          <select
            value={value || 'individual'}
            onChange={(e) => onChange(e.target.value)}
            className={baseInput}
          >
            <option value="individual">
              Each page as separate file
            </option>
            <option value="page_ranges">By page ranges</option>
            <option value="every_n_pages">Fixed size chunks</option>
          </select>
        </div>
      );

    case 'page_ranges':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Page Ranges
          </label>

          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className={baseInput}
            placeholder="e.g. 1-3, 5, 7-10"
          />
        </div>
      );

    case 'page_numbers':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Page Numbers
          </label>

          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className={baseInput}
            placeholder="e.g. 1, 3, 5"
          />
        </div>
      );

    case 'page_order':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Page Order
          </label>

          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className={baseInput}
            placeholder="e.g. 3,1,2,4"
          />
        </div>
      );

    case 'search_text':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            {optionLabel || 'Text'}
          </label>

          <textarea
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className={`${baseInput} resize-y`}
            rows={3}
            placeholder={optionPlaceholder || 'Enter text'}
          />
        </div>
      );

    case 'crop_margins':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Crop Margins (top,right,bottom,left)
          </label>

          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className={baseInput}
            placeholder="e.g. 10,10,10,10"
          />
        </div>
      );

    case 'watermark_text':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Watermark Text
          </label>

          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className={baseInput}
            placeholder="CONFIDENTIAL"
          />
        </div>
      );

    case 'opacity':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Opacity: {value || 50}%
          </label>

          <input
            type="range"
            min="0"
            max="100"
            value={value || 50}
            onChange={(e) => onChange(Number(e.target.value))}
            className="w-full"
            style={{ accentColor: primaryColor }}
          />
        </div>
      );

    case 'position':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Position
          </label>

          <select
            value={value || 'center'}
            onChange={(e) => onChange(e.target.value)}
            className={baseInput}
          >
            <option value="center">Center</option>
            <option value="top-left">Top Left</option>
            <option value="top-right">Top Right</option>
            <option value="bottom-left">Bottom Left</option>
            <option value="bottom-right">Bottom Right</option>
          </select>
        </div>
      );

    case 'format':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Number Format
          </label>

          <select
            value={value || 'numeric'}
            onChange={(e) => onChange(e.target.value)}
            className={baseInput}
          >
            <option value="numeric">Numeric (1, 2, 3)</option>
            <option value="roman">Roman (I, II, III)</option>
            <option value="alphabetic">Alphabetic (A, B, C)</option>
          </select>
        </div>
      );

    case 'start_page':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Starting Page Number
          </label>

          <input
            type="number"
            min="1"
            value={value || 1}
            onChange={(e) => onChange(Number(e.target.value))}
            className={baseInput}
          />
        </div>
      );

    case 'header_text':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Header Text
          </label>

          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className={baseInput}
            placeholder="Header text"
          />
        </div>
      );

    case 'footer_text':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Footer Text
          </label>

          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className={baseInput}
            placeholder="Footer text"
          />
        </div>
      );

    case 'text':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Text to Add
          </label>

          <textarea
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className={`${baseInput} resize-y`}
            rows={3}
            placeholder="Enter text"
          />
        </div>
      );

    case 'redact_text':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Text to Redact
          </label>

          <textarea
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className={`${baseInput} resize-y`}
            rows={3}
            placeholder="Enter text to redact"
          />
        </div>
      );

    case 'page':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Page Number
          </label>

          <input
            type="number"
            min="1"
            value={value || 1}
            onChange={(e) => onChange(Number(e.target.value))}
            className={baseInput}
          />
        </div>
      );

    case 'x':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            X Position
          </label>

          <input
            type="number"
            value={value || 0}
            onChange={(e) => onChange(Number(e.target.value))}
            className={baseInput}
          />
        </div>
      );

    case 'y':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Y Position
          </label>

          <input
            type="number"
            value={value || 0}
            onChange={(e) => onChange(Number(e.target.value))}
            className={baseInput}
          />
        </div>
      );

    case 'width':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Width (px)
          </label>

          <input
            type="number"
            min="1"
            value={value || 800}
            onChange={(e) => onChange(Number(e.target.value))}
            className={baseInput}
          />
        </div>
      );

    case 'height':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Height (px)
          </label>

          <input
            type="number"
            min="1"
            value={value || 600}
            onChange={(e) => onChange(Number(e.target.value))}
            className={baseInput}
          />
        </div>
      );

    case 'font_size':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Font Size
          </label>

          <input
            type="number"
            min="6"
            max="72"
            value={value || 12}
            onChange={(e) => onChange(Number(e.target.value))}
            className={baseInput}
          />
        </div>
      );

    case 'scale':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Scale: {value || 100}%
          </label>

          <input
            type="range"
            min="25"
            max="200"
            value={value || 100}
            onChange={(e) => onChange(Number(e.target.value))}
            className="w-full"
            style={{ accentColor: primaryColor }}
          />
        </div>
      );

    case 'language':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Language
          </label>

          <select
            value={value || 'eng'}
            onChange={(e) => onChange(e.target.value)}
            className={baseInput}
          >
            <option value="eng">English</option>
            <option value="spa">Spanish</option>
            <option value="fra">French</option>
            <option value="deu">German</option>
            <option value="chi_sim">Chinese</option>
            <option value="jpn">Japanese</option>
            <option value="kor">Korean</option>
            <option value="ara">Arabic</option>
          </select>
        </div>
      );

    case 'output_format':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Output Format
          </label>

          <select
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className={baseInput}
          >
            <option value="jpg">JPG</option>
            <option value="png">PNG</option>
            <option value="webp">WebP</option>
            <option value="gif">GIF</option>
            <option value="tiff">TIFF</option>
            <option value="bmp">BMP</option>
          </select>
        </div>
      );

    case 'target_language':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Target Language
          </label>

          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className={baseInput}
            placeholder="e.g. Spanish"
          />
        </div>
      );

    case 'question':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Your Question
          </label>

          <textarea
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className={`${baseInput} resize-y`}
            rows={3}
            placeholder="Ask a question about the document"
          />
        </div>
      );

    case 'message':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Your Message
          </label>

          <textarea
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className={`${baseInput} resize-y`}
            rows={3}
            placeholder="Type your message"
          />
        </div>
      );

    case 'instructions':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Rewrite Instructions
          </label>

          <textarea
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className={`${baseInput} resize-y`}
            rows={3}
            placeholder="e.g. Simplify the language"
          />
        </div>
      );

    case 'summary_type':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Summary Type
          </label>

          <select
            value={value || 'brief'}
            onChange={(e) => onChange(e.target.value)}
            className={baseInput}
          >
            <option value="brief">Brief</option>
            <option value="detailed">Detailed</option>
            <option value="bullet_points">Bullet Points</option>
          </select>
        </div>
      );

    case 'signature_text':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Signature Text
          </label>

          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className={baseInput}
            placeholder="e.g. John Doe"
          />
        </div>
      );

    case 'name':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Full Name
          </label>

          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className={baseInput}
            placeholder="Full name"
          />
        </div>
      );

    case 'email':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Email
          </label>

          <input
            type="email"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className={baseInput}
            placeholder="email@example.com"
          />
        </div>
      );

    case 'date':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Date
          </label>

          <input
            type="date"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className={baseInput}
          />
        </div>
      );

    case 'certificate':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Certificate File (PFX/P12)
          </label>

          <input
            type="file"
            accept=".pfx,.p12"
            onChange={(e) => onChange(e.target.files?.[0])}
            className={`${baseInput} text-xs sm:text-sm`}
          />
        </div>
      );

    case 'color_mode':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Color Mode
          </label>

          <select
            value={value || 'color'}
            onChange={(e) => onChange(e.target.value)}
            className={baseInput}
          >
            <option value="color">Color</option>
            <option value="grayscale">Grayscale</option>
          </select>
        </div>
      );

    case 'pdfa_level':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            PDF/A Level
          </label>

          <select
            value={value || '1b'}
            onChange={(e) => onChange(e.target.value)}
            className={baseInput}
          >
            <option value="1a">PDF/A-1a</option>
            <option value="1b">PDF/A-1b</option>
            <option value="2a">PDF/A-2a</option>
            <option value="2b">PDF/A-2b</option>
            <option value="3a">PDF/A-3a</option>
            <option value="3b">PDF/A-3b</option>
          </select>
        </div>
      );

    case 'title':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Title
          </label>

          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className={baseInput}
            placeholder="Document title"
          />
        </div>
      );

    case 'author':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Author
          </label>

          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className={baseInput}
            placeholder="Author name"
          />
        </div>
      );

    case 'subject':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Subject
          </label>

          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className={baseInput}
            placeholder="Subject"
          />
        </div>
      );

    case 'keywords':
      return (
        <div key={optionKey} className="min-w-0">
          <label className="mb-1 block text-xs font-semibold text-[#666]">
            Keywords
          </label>

          <input
            type="text"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            className={baseInput}
            placeholder="Comma-separated keywords"
          />
        </div>
      );

    default:
      return null;
  }
}

function getDefaultOptions(toolOptions = []) {
  const defaults = {};

  if (toolOptions.includes('color')) {
    defaults.color = '#FFFF00';
  }

  if (toolOptions.includes('case_sensitive')) {
    defaults.case_sensitive = false;
  }

  if (toolOptions.includes('rotation')) {
    defaults.rotation = 90;
  }

  if (toolOptions.includes('quality')) {
    defaults.quality = 80;
  }

  if (toolOptions.includes('compression_level')) {
    defaults.compression_level = 'medium';
  }

  if (toolOptions.includes('optimization_level')) {
    defaults.optimization_level = 'medium';
  }

  if (toolOptions.includes('split_mode')) {
    defaults.split_mode = 'individual';
  }

  if (toolOptions.includes('position')) {
    defaults.position = 'center';
  }

  if (toolOptions.includes('opacity')) {
    defaults.opacity = 50;
  }

  if (toolOptions.includes('scale')) {
    defaults.scale = 100;
  }

  if (toolOptions.includes('color_mode')) {
    defaults.color_mode = 'color';
  }

  if (toolOptions.includes('pdfa_level')) {
    defaults.pdfa_level = '1b';
  }

  return defaults;
}

function getErrorMessage(err) {
  const status = err?.status;
  const msg = String(err?.message || '').trim();

  const data =
    err?.data ||
    err?.response?.data ||
    null;

  if (
    data &&
    typeof data === 'object' &&
    !Array.isArray(data)
  ) {
    const fieldLabels = {
      text: 'Text',
      pages: 'Page numbers',
      page: 'Page number',
      file: 'File',
      files: 'Files',
      password: 'Password',
      user_password: 'User password',
      owner_password: 'Owner password',
      search_text: 'Text to redact',
      page_ranges: 'Page ranges',
      question: 'Question',
      message: 'Message',
      name: 'Name',
      email: 'Email',
    };

    const messages = [];

    Object.entries(data).forEach(([field, value]) => {
      const label =
        fieldLabels[field] ||
        field
          .replace(/_/g, ' ')
          .replace(/\b\w/g, (char) => char.toUpperCase());

      if (Array.isArray(value)) {
        value.forEach((item) => {
          messages.push(`${label}: ${String(item)}`);
        });
      } else if (typeof value === 'string') {
        messages.push(`${label}: ${value}`);
      }
    });

    if (messages.length > 0) {
      return messages.join(' ');
    }
  }

  if (msg) {
    const lower = msg.toLowerCase();

    if (lower.includes('password')) {
      return 'Incorrect password. Please check and try again.';
    }

    if (
      lower.includes('timeout') ||
      lower.includes('timed out')
    ) {
      return 'Processing timed out. Please try again.';
    }

    return msg;
  }

  switch (status) {
    case 400:
      return 'The request was invalid. Please check your file and options.';
    case 401:
      return 'Unauthorized request. Please try again.';
    case 403:
      return 'You do not have permission to perform this action.';
    case 404:
      return 'The requested service was not found.';
    case 408:
      return 'The request timed out. Please try again.';
    case 413:
      return 'The file is too large. Please use a smaller file.';
    case 415:
      return 'This file type is not supported. Please check the format.';
    case 422:
      return 'The file could not be processed.';
    case 429:
      return 'Too many requests. Please wait a moment.';
    case 500:
    case 502:
    case 503:
      return 'Server error. Please try again in a moment.';
    default:
      return 'Conversion failed. Please try again.';
  }
}

const ACTION_LABELS = {
  'unlock-pdf': 'Unlock PDF',
  'protect-pdf': 'Protect PDF',
  'encrypt-pdf': 'Encrypt PDF',
  'decrypt-pdf': 'Decrypt PDF',
  'remove-pdf-password': 'Remove Password',
  'change-pdf-password': 'Change Password',
  'compress-pdf': 'Compress PDF',
  'merge-pdf': 'Merge PDF',
  'split-pdf': 'Split PDF',
  'rotate-pdf': 'Rotate PDF',
  'crop-pdf': 'Crop PDF',
  'repair-pdf': 'Repair PDF',
  'flatten-pdf': 'Flatten PDF',
  'redact-pdf': 'Redact PDF',
  'sign-pdf': 'Sign PDF',
  'esign-pdf': 'eSign PDF',
  'certificate-sign-pdf': 'Sign with Certificate',
  'verify-pdf-signature': 'Verify Signature',
  'compare-pdfs': 'Compare PDFs',
  'delete-pdf-pages': 'Delete Pages',
  'duplicate-pdf-pages': 'Duplicate Pages',
  'extract-pdf-pages': 'Extract Pages',
  'reorder-pdf-pages': 'Reorder Pages',
  'resize-pdf-pages': 'Resize Pages',
  'add-watermark': 'Add Watermark',
  'remove-watermark': 'Remove Watermark',
  'add-header-footer': 'Add Header & Footer',
  'add-page-numbers': 'Add Page Numbers',
  'add-text-to-pdf': 'Add Text',
  'highlight-pdf': 'Highlight PDF',
  'draw-on-pdf': 'Draw on PDF',
  'annotate-pdf': 'Annotate PDF',
  'fill-pdf-form': 'Fill Form',
  'edit-pdf': 'Edit PDF',
  'pdf-optimizer': 'Optimize PDF',
  'print-ready-pdf': 'Make Print Ready',
  'pdf-a-converter': 'Convert to PDF/A',
  'pdf-booklet-creator': 'Create Booklet',
  'pdf-page-counter': 'Count Pages',
  'pdf-file-size-checker': 'Check File Size',
  'pdf-metadata-editor': 'Update Metadata',
  'ocr-pdf': 'Run OCR',
  'ocr-image': 'Extract Text',
  'image-to-text': 'Extract Text',
  'handwriting-ocr': 'Recognize Handwriting',
  'scanned-pdf-to-searchable': 'Make Searchable',
  'compress-images': 'Compress Images',
  'convert-images': 'Convert Images',
  'resize-images': 'Resize Images',
  'crop-images': 'Crop Images',
  'rotate-images': 'Rotate Images',
  'remove-background': 'Remove Background',
  'extract-pdf-images': 'Extract Images',
  'ai-document-qa': 'Ask Question',
  'ai-invoice-reader': 'Read Invoice',
  'ai-pdf-chat': 'Send Message',
  'ai-pdf-rewrite': 'Rewrite PDF',
  'ai-pdf-summary': 'Summarize PDF',
  'ai-pdf-translator': 'Translate PDF',
  'ai-resume-parser': 'Parse Resume',
  'ai-table-extraction': 'Extract Tables',
};

export function ToolConverter({
  headline = 'Upload file',
  description = 'Select or drag and drop a file to begin',
  icon = 'FileText',
  accept,
  multiple = false,
  theme = {
    primary: '#D24726',
    light: '#FDF0EC',
  },
  slug = '',
  toolOptions = [],
  formats,
}) {
  const [files, setFiles] = useState([]);
  const [dragging, setDragging] = useState(false);
  const [busy, setBusy] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);
  const [options, setOptions] = useState(() =>
    getDefaultOptions(toolOptions)
  );
  const [jobStatus, setJobStatus] = useState(null);
  const [cloudMode, setCloudMode] = useState(null);
  const [cloudUrl, setCloudUrl] = useState('');
  const [cloudBusy, setCloudBusy] = useState(false);

  const fileInputRef = useRef(null);

  const primaryColor =
    theme?.primary || '#D24726';

  const toolConfig = getToolConfig(slug);

  const getOptionLabel = (optionKey) => {
    if (optionKey === 'search_text') {
      if (slug === 'highlight-pdf') {
        return 'Text to Highlight';
      }

      if (slug === 'redact-pdf') {
        return 'Text to Redact';
      }

      return 'Search Text';
    }

    return null;
  };

  const getOptionPlaceholder = (optionKey) => {
    if (optionKey === 'search_text') {
      if (slug === 'highlight-pdf') {
        return 'Enter text to highlight';
      }

      if (slug === 'redact-pdf') {
        return 'Enter text to redact';
      }

      return 'Enter text';
    }

    return null;
  };

  const isMultiFile =
    multiple || toolConfig?.multiFile || false;

  const selectFiles = (incomingFiles) => {
    if (!incomingFiles || incomingFiles.length === 0) {
      return;
    }

    const arr = Array.from(incomingFiles);

    if (accept) {
      const accepted = accept
        .split(',')
        .map((a) => a.trim().toLowerCase())
        .filter(Boolean);

      const extensionMimeMap = {
        jpg: 'image/jpeg',
        jpeg: 'image/jpeg',
        png: 'image/png',
        webp: 'image/webp',
        gif: 'image/gif',
        bmp: 'image/bmp',
        tif: 'image/tiff',
        tiff: 'image/tiff',
        svg: 'image/svg+xml',
        heic: 'image/heic',
        heif: 'image/heif',

        pdf: 'application/pdf',

        doc: 'application/msword',
        docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        xls: 'application/vnd.ms-excel',
        xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        ppt: 'application/vnd.ms-powerpoint',
        pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',

        txt: 'text/plain',
        csv: 'text/csv',
        html: 'text/html',
        htm: 'text/html',
        xml: 'application/xml',

        zip: 'application/zip',
      };

      const matchesAcceptedType = (file) => {
        const filename = file.name || '';

        const extension = filename.includes('.')
          ? filename.split('.').pop().toLowerCase()
          : '';

        const mimeType = (file.type || '').toLowerCase();

        const extensionMime =
          extensionMimeMap[extension] || '';

        return accepted.some((type) => {
          if (type === mimeType) {
            return true;
          }

          if (type === `.${extension}`) {
            return true;
          }

          if (type === extensionMime) {
            return true;
          }

          if (type.endsWith('/*')) {
            const category = type.split('/')[0];

            return (
              mimeType.startsWith(`${category}/`) ||
              extensionMime.startsWith(`${category}/`)
            );
          }

          return false;
        });
      };

      const invalid = arr.filter(
        (file) => !matchesAcceptedType(file)
      );

      if (invalid.length > 0) {
        setError(
          `Unsupported file type: ${invalid[0].name}. Accepted: ${accept}`
        );

        return;
      }
    }

    const empty = arr.filter(
      (file) => file.size === 0
    );

    if (empty.length > 0) {
      setError(
        'Cannot process empty files. Please select a valid file.'
      );

      return;
    }

    setFiles(
      isMultiFile
        ? (prev) => [...prev, ...arr]
        : [arr[0]]
    );

    setError(null);
    setResult(null);
  };

  const removeFile = (index) => {
    setFiles((prev) => {
      const next = prev.filter(
        (_, i) => i !== index
      );

      if (next.length === 0) {
        setResult(null);
        setError(null);
      }

      return next;
    });
  };

  useEffect(() => {
    return () => {
      if (result?.url?.startsWith('blob:')) {
        URL.revokeObjectURL(result.url);
      }
    };
  }, [result]);

  const resetFlow = () => {
    setFiles([]);
    setOptions(getDefaultOptions(toolOptions));
    setJobStatus(null);
    setResult(null);
    setUploadProgress(0);
    setError(null);
    setCloudMode(null);
    setCloudUrl('');
  };

  const handleCloudUpload = async () => {
    if (!cloudUrl.trim()) {
      setError('Please enter a valid URL.');
      return;
    }

    setCloudBusy(true);
    setError(null);

    try {
      const response = await uploadFromUrl(
        cloudUrl.trim()
      );

      const fileUrl =
        response?.file_url ||
        response?.url ||
        response?.download_url;

      const filename =
        response?.filename ||
        response?.original_filename ||
        cloudUrl
          .trim()
          .split('/')
          .pop()
          ?.split('?')[0] ||
        'cloud_file';

      if (fileUrl) {
        const res = await fetch(fileUrl);
        const blob = await res.blob();

        const file = new File(
          [blob],
          filename,
          {
            type:
              blob.type ||
              'application/octet-stream',
          }
        );

        setFiles(
          isMultiFile
            ? [file]
            : [file]
        );

        setCloudMode(null);
        setCloudUrl('');
      } else if (response?.file_id) {
        setFiles([
          {
            name: filename,
            size: response?.file_size || 0,
            file_id: response.file_id,
          },
        ]);

        setCloudMode(null);
        setCloudUrl('');
      } else {
        throw new Error(
          'Could not retrieve file from cloud. Please try uploading directly.'
        );
      }
    } catch (err) {
      setError(
        err?.message ||
          'Failed to fetch file from URL. Please check the link and try again.'
      );
    } finally {
      setCloudBusy(false);
    }
  };

  const updateOption = (key, value) =>
    setOptions((prev) => ({
      ...prev,
      [key]: value,
    }));

  const handleConvert = async () => {
    if (!files.length || !slug) {
      return;
    }

    if (
      toolOptions.includes('password') &&
      !options.password
    ) {
      setError('Please enter a password.');
      return;
    }

    if (
      toolOptions.includes('user_password') &&
      !options.user_password
    ) {
      setError('Please enter a user password.');
      return;
    }

    if (
      toolOptions.includes('question') &&
      !options.question
    ) {
      setError('Please enter a question.');
      return;
    }

    if (
      toolOptions.includes('message') &&
      !options.message
    ) {
      setError('Please enter a message.');
      return;
    }

    if (
      toolOptions.includes('signature_image') &&
      !(options.signature_image instanceof File)
    ) {
      setError(
        'Please upload your signature image.'
      );

      return;
    }

    if (toolOptions.includes('search_text')) {
      const searchText = String(
        options.search_text || ''
      ).trim();

      if (!searchText) {
        setError(
          slug === 'highlight-pdf'
            ? 'Text to highlight is required.'
            : slug === 'redact-pdf'
              ? 'Text to redact is required.'
              : 'Text is required.'
        );

        return;
      }
    }

    const backendOptions = {
      ...options,
    };

    if (slug === 'highlight-pdf') {
      backendOptions.search_text = String(
        options.search_text || ''
      ).trim();

      if (!backendOptions.search_text) {
        setError(
          'Text to highlight is required.'
        );

        return;
      }
    }

    if (slug === 'redact-pdf') {
      backendOptions.search_text = String(
        options.search_text || ''
      ).trim();

      if (!backendOptions.search_text) {
        setError(
          'Text to redact is required.'
        );

        return;
      }
    }

    setBusy(true);
    setError(null);
    setResult(null);
    setJobStatus(null);
    setUploadProgress(0);

    try {
      const response =
        await processToolJob({
          files,
          slug,
          options: backendOptions,

          onUploadProgress: (pct) =>
            setUploadProgress(pct),

          onStatus: (status) =>
            setJobStatus(status),
        });

      if (response?.blob) {
        const objectUrl =
          URL.createObjectURL(
            response.blob
          );

        setResult({
          url: objectUrl,
          filename:
            response.filename ||
            'output.pdf',
        });
      } else {
        throw new Error(
          'No result file returned.'
        );
      }
    } catch (err) {
      setError(
        getErrorMessage(err)
      );

      setResult(null);
    } finally {
      setBusy(false);
    }
  };

  const actionLabel =
    ACTION_LABELS[slug] ||
    'Convert now';

  const downloadLabel =
    result?.filename
      ? `Download ${
          result.filename.length > 30
            ? result.filename.slice(0, 27) +
              '...'
            : result.filename
        }`
      : 'Download';

  /*
   * RESPONSIVE CTA
   * Mobile = full available width
   * Desktop = original compact button
   */
  const ctaButtonClass =
    'inline-flex h-12 w-full max-w-full min-w-0 shrink items-center justify-center gap-2 rounded-full px-5 text-[15px] font-bold text-white shadow-md transition-all duration-200 hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:h-14 sm:w-auto sm:min-w-[220px] sm:px-9 sm:text-[17px]';

  return (
    <div
      className="mx-auto box-border w-full min-w-0 max-w-[720px] overflow-hidden rounded-2xl border-2 border-dashed px-4 py-6 text-center transition-all sm:px-6 sm:py-8 md:px-10 md:py-10"
      style={{
        borderColor: dragging
          ? primaryColor
          : `${primaryColor}55`,
        backgroundColor: dragging
          ? `${primaryColor}08`
          : '#fafafa',
      }}
      onDragOver={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragging(true);
      }}
      onDragLeave={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragging(false);
      }}
      onDrop={(e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragging(false);

        if (
          e.dataTransfer?.files?.length
        ) {
          selectFiles(
            e.dataTransfer.files
          );
        }
      }}
    >
      {/* HEADER */}

      <div className="flex min-w-0 flex-col items-center gap-3">
        <div className="flex w-full min-w-0 flex-wrap items-center justify-center gap-2 sm:flex-nowrap sm:gap-3">
          <span
            className="inline-flex shrink-0 items-center justify-center rounded-[10px] shadow-sm"
            style={{
              backgroundColor:
                primaryColor,
              width: 44,
              height: 44,
            }}
          >
            <Image
              src="/icon.png"
              alt={headline}
              width={34}
              height={34}
              className="object-contain"
              priority
            />
          </span>

          <h1
            className="min-w-0 max-w-full break-words text-center text-[19px] font-bold leading-tight sm:text-[26px]"
            style={{
              color: primaryColor,
            }}
          >
            {headline}
          </h1>
        </div>

        <p className="mx-auto w-full min-w-0 max-w-md break-words px-1 text-[13px] leading-5 text-[#555] sm:px-0 sm:text-[15px]">
          {description}
        </p>
      </div>

      {/* FILE INPUT */}

      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        accept={accept}
        multiple={isMultiFile}
        onChange={(e) => {
          if (e.target.files?.length) {
            selectFiles(
              e.target.files
            );
          }

          e.target.value = '';
        }}
      />

      {/* CLOUD URL */}

      {cloudMode &&
        files.length === 0 && (
          <div className="mx-auto mt-5 w-full max-w-md min-w-0">
            <div className="flex w-full min-w-0 flex-col gap-2 sm:flex-row sm:items-center">
              <input
                type="url"
                value={cloudUrl}
                onChange={(e) =>
                  setCloudUrl(
                    e.target.value
                  )
                }
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleCloudUpload();
                  }
                }}
                className="box-border w-full min-w-0 rounded-lg border border-[#ddd] px-3 py-2 text-sm text-[#333] focus:outline-none focus:border-[#aaa]"
                placeholder="https://example.com/file.pdf"
                autoFocus
              />

              <button
                type="button"
                onClick={
                  handleCloudUpload
                }
                disabled={cloudBusy}
                className="inline-flex w-full shrink-0 items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all disabled:opacity-60 sm:w-auto"
                style={{
                  backgroundColor:
                    primaryColor,
                }}
              >
                {cloudBusy ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : null}

                {cloudBusy
                  ? 'Fetching...'
                  : 'Fetch'}
              </button>

              <button
                type="button"
                onClick={() => {
                  setCloudMode(null);
                  setCloudUrl('');
                  setError(null);
                }}
                className="inline-flex w-full shrink-0 items-center justify-center rounded-lg border border-[#ddd] px-3 py-2 text-sm text-[#999] transition-colors hover:text-[#555] sm:w-auto"
              >
                <X className="size-4" />
              </button>
            </div>

            <p className="mt-2 text-xs text-[#999]">
              Paste a direct download link
              to your file.
            </p>
          </div>
        )}

      {/* SELECTED FILES */}

      {files.length > 0 &&
        !result?.url && (
          <div className="mx-auto mt-5 w-full max-w-md min-w-0 space-y-2 text-left">
            {files.map((f, i) => (
              <div
                key={i}
                className="flex w-full min-w-0 items-center justify-between gap-2 rounded-lg border border-[#e5e5e5] bg-white px-2.5 py-2 shadow-sm sm:gap-3 sm:px-3"
              >
                <div className="flex min-w-0 flex-1 items-center gap-2">
                  <FileIcon className="size-4 shrink-0 text-[#999]" />

                  <span className="min-w-0 flex-1 truncate text-xs text-[#333] sm:text-sm">
                    {f.name}
                  </span>

                  {typeof f.size ===
                    'number' &&
                    f.size > 0 && (
                      <span className="hidden shrink-0 text-xs text-[#999] xs:inline sm:inline">
                        (
                        {(
                          f.size / 1024
                        ).toFixed(0)}{' '}
                        KB)
                      </span>
                    )}
                </div>

                {!busy && (
                  <button
                    type="button"
                    onClick={() =>
                      removeFile(i)
                    }
                    className="shrink-0 text-[#999] hover:text-[#555]"
                    title="Remove file"
                  >
                    <X className="size-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

      {/* ADD MORE FILES */}

      {files.length > 0 &&
        isMultiFile &&
        !result?.url && (
          <div className="mt-3 flex justify-center">
            <button
              type="button"
              onClick={() =>
                fileInputRef.current?.click()
              }
              className="inline-flex items-center gap-1 text-sm font-medium transition-colors"
              style={{
                color: primaryColor,
              }}
            >
              <Plus className="size-4" />
              <span>
                Add more files
              </span>
            </button>
          </div>
        )}

      {/* OPTIONS */}

      {toolOptions.length > 0 &&
        files.length > 0 &&
        !result?.url && (
          <div className="mx-auto mt-5 w-full max-w-md min-w-0 space-y-3 rounded-xl border border-[#e5e5e5] bg-white p-3 text-left shadow-sm sm:mt-6 sm:p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#999]">
              Options
            </p>

            {toolOptions.map(
              (optKey) => (
                <OptionField
                  key={optKey}
                  optionKey={optKey}
                  optionLabel={getOptionLabel(
                    optKey
                  )}
                  optionPlaceholder={getOptionPlaceholder(
                    optKey
                  )}
                  value={
                    options[optKey]
                  }
                  onChange={(val) =>
                    updateOption(
                      optKey,
                      val
                    )
                  }
                  primaryColor={
                    primaryColor
                  }
                />
              )
            )}
          </div>
        )}

      {/* UPLOAD PROGRESS */}

      {busy &&
        uploadProgress > 0 &&
        uploadProgress < 100 && (
          <div className="mx-auto mt-6 w-full max-w-md min-w-0">
            <div className="mb-1 flex items-center justify-between text-xs text-[#777]">
              <span>
                Uploading
              </span>

              <span>
                {uploadProgress}%
              </span>
            </div>

            <div className="h-2 w-full overflow-hidden rounded-full bg-[#e5e5e5]">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${uploadProgress}%`,
                  backgroundColor:
                    primaryColor,
                }}
              />
            </div>
          </div>
        )}

      {/* ERROR */}

      {error && (
        <div className="mx-auto mt-6 flex w-full max-w-md min-w-0 items-start gap-2 rounded-lg bg-red-50 p-3 text-left text-sm text-red-600">
          <AlertCircle className="mt-0.5 size-4 shrink-0" />

          <span className="min-w-0 break-words">
            {error}
          </span>
        </div>
      )}

      {/* MAIN CTA */}

      <div className="mt-5 flex w-full min-w-0 cursor-pointer justify-center sm:mt-6">
        {result &&
        result.url ? (
          <a
            href={result.url}
            download={result.filename}
            className={ctaButtonClass}
            style={{
              backgroundColor:
                primaryColor,
            }}
          >
            <Download className="size-5 shrink-0" />

            <span className="min-w-0 truncate">
              {downloadLabel}
            </span>
          </a>
        ) : files.length > 0 ? (
          <button
            type="button"
            onClick={handleConvert}
            disabled={busy}
            className={ctaButtonClass}
            style={{
              backgroundColor:
                primaryColor,
            }}
          >
            {busy ? (
              <>
                <Loader2 className="size-5 shrink-0 animate-spin" />

                <span className="min-w-0 truncate">
                  {jobStatus?.status
                    ? jobStatus.status
                    : 'Converting'}

                  {typeof jobStatus?.progress ===
                    'number' &&
                    jobStatus.progress >
                      0
                    ? ` - ${jobStatus.progress}%`
                    : ''}
                </span>
              </>
            ) : (
              <span className="min-w-0 truncate">
                {actionLabel}
              </span>
            )}
          </button>
        ) : (
          <button
            className={ctaButtonClass}
            type="button"
            onClick={() =>
              fileInputRef.current?.click()
            }
            style={{
              backgroundColor:
                primaryColor,
            }}
          >
            <Plus className="size-5 shrink-0" />

            <span className="min-w-0 truncate">
              {isMultiFile
                ? 'Choose files'
                : 'Choose file'}
            </span>
          </button>
        )}
      </div>

      {/* CONVERT ANOTHER */}

      {result &&
        result.url && (
          <div className="mt-4 flex justify-center">
            <button
              type="button"
              onClick={resetFlow}
              className="inline-flex items-center gap-1 text-sm font-medium text-[#777] transition-colors hover:text-[#555]"
              style={{
                color: primaryColor,
              }}
            >
              <RefreshCw className="size-4" />

              <span>
                Convert another
              </span>
            </button>
          </div>
        )}

      {/* DRAG & DROP INFO */}

      {files.length === 0 &&
        !cloudMode && (
          <div className="mx-auto mt-5 flex w-full min-w-0 max-w-md items-center justify-center gap-2 text-[#999] sm:gap-3">
            <FileCheck2 className="size-4 shrink-0" />

            <span className="min-w-0 text-xs">
              Drag &amp; drop or choose a
              file
            </span>

            <Layers className="size-4 shrink-0" />
          </div>
        )}

      {/* SUPPORTED FORMATS */}

      {formats?.length > 0 && (
        <div className="mt-5 flex w-full min-w-0 flex-wrap items-center justify-center gap-1.5 px-0 sm:mt-6 sm:gap-2 sm:px-2">
          <span className="mr-1 text-[10px] font-semibold uppercase tracking-wider text-[#999] sm:text-[12px]">
            Supported Formats:
          </span>

          {formats.map((fmt, i) => (
            <span
              key={`${fmt}-${i}`}
              className="inline-flex max-w-full items-center rounded-full px-2.5 py-1 text-[9px] font-bold leading-none sm:px-3 sm:py-1.5 sm:text-[12px]"
              style={{
                color: primaryColor,
                backgroundColor:
                  theme?.light ||
                  '#FDF0EC',
                border: `1px solid ${primaryColor}25`,
              }}
            >
              {fmt}
            </span>
          ))}
        </div>
      )}

      {/* PRIVACY */}

      <p className="mx-auto mt-5 max-w-md px-1 text-xs leading-5 text-[#999] sm:mt-6 sm:text-sm">
        Files stay private and are
        purged from our servers after
        download.
      </p>
    </div>
  );
}

export const UploadZone = ToolConverter;