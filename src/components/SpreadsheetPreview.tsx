import React, { useState } from 'react';
import { FileSpreadsheet, Sparkles, ArrowRight, FileText, Check } from 'lucide-react';
import {
  BEFORE_CLEANING_ROWS,
  AFTER_CLEANING_ROWS,
  INVENTORY_SAMPLE_ROWS,
  SALES_TRACKER_ROWS,
  PDF_EXTRACT_ROWS,
  type DataEntryPreviewType,
} from '../data/newServicesData';

interface SpreadsheetPreviewProps {
  type: DataEntryPreviewType;
  compact?: boolean;
}

export default function SpreadsheetPreview({ type, compact = false }: SpreadsheetPreviewProps) {
  const [viewMode, setViewMode] = useState<'after' | 'before'>('after');

  if (type === 'before-after') {
    const rows = viewMode === 'before' ? BEFORE_CLEANING_ROWS : AFTER_CLEANING_ROWS;
    return (
      <div className="w-full max-w-full min-w-0 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
        {/* Toolbar Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200 min-w-0">
            <FileSpreadsheet size={15} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span className="truncate">customer_leads_demo.xlsx</span>
          </div>
          {!compact ? (
            <div className="inline-flex rounded-lg bg-white dark:bg-slate-900 p-0.5 border border-slate-200 dark:border-slate-700 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() => setViewMode('before')}
                className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                  viewMode === 'before'
                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300'
                    : 'text-slate-500 hover:text-slate-700 dark:text-slate-400'
                }`}
              >
                Before (Raw)
              </button>
              <button
                type="button"
                onClick={() => setViewMode('after')}
                className={`px-2.5 py-1 rounded-md transition-colors flex items-center gap-1 cursor-pointer ${
                  viewMode === 'after'
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-500 hover:text-slate-700 dark:text-slate-400'
                }`}
              >
                <Sparkles size={11} /> After (Cleaned)
              </button>
            </div>
          ) : (
            <span className="text-[10px] font-semibold uppercase tracking-wide text-emerald-700 dark:text-emerald-400">
              Before / After
            </span>
          )}
        </div>

        {/* Formula Bar */}
        {!compact && (
          <div className="px-3 py-1.5 text-[11px] font-mono bg-slate-50 dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 flex items-center gap-2 max-w-full sheet-scroll whitespace-nowrap">
            <span className="text-slate-400 font-sans font-semibold border-r border-slate-200 dark:border-slate-700 pr-2 shrink-0">fx</span>
            {viewMode === 'before' ? (
              <span className="text-amber-700 dark:text-amber-400">
                Raw import · 1 duplicate row (ID 102), inconsistent casing, extra spaces & mixed date formats
              </span>
            ) : (
              <span className="text-emerald-700 dark:text-emerald-400">
                =TRIM(PROPER(B2)) · Duplicate removed · Standardized ISO dates, phone & INR currency formatting
              </span>
            )}
          </div>
        )}

        {/* Table */}
        <div className={`w-full max-w-full ${compact ? 'overflow-hidden' : 'sheet-scroll'}`}>
          <table className={`w-full text-left border-collapse ${compact ? 'text-[10px]' : 'text-xs min-w-[680px]'}`}>
            <thead>
              <tr className="bg-emerald-700 dark:bg-emerald-800 text-white font-semibold">
                <th className="px-2.5 py-2 border-r border-emerald-600/50 w-8 text-center">#</th>
                <th className="px-2.5 py-2 border-r border-emerald-600/50">ID</th>
                <th className="px-2.5 py-2 border-r border-emerald-600/50">Client Name</th>
                {!compact && <th className="px-2.5 py-2 border-r border-emerald-600/50">Email</th>}
                <th className="px-2.5 py-2 border-r border-emerald-600/50">Phone</th>
                <th className="px-2.5 py-2 border-r border-emerald-600/50">City</th>
                <th className="px-2.5 py-2 border-r border-emerald-600/50">Date</th>
                <th className="px-2.5 py-2 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 tabular-nums">
              {rows.slice(0, compact ? 4 : rows.length).map((row, idx) => {
                const isDup = viewMode === 'before' && idx === 2;
                return (
                  <tr
                    key={`${viewMode}-${idx}`}
                    className={
                      isDup
                        ? 'bg-amber-50/90 dark:bg-amber-950/30 text-amber-900 dark:text-amber-200'
                        : idx % 2 === 1
                        ? 'bg-slate-50/70 dark:bg-slate-800/40 text-slate-800 dark:text-slate-200'
                        : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200'
                    }
                  >
                    <td className="px-2 py-1.5 text-center text-slate-400 bg-slate-50 dark:bg-slate-800/70 border-r border-slate-200 dark:border-slate-700 font-mono">
                      {idx + 2}
                    </td>
                    <td className="px-2.5 py-1.5 border-r border-slate-200 dark:border-slate-800 font-mono whitespace-nowrap">
                      {row.id}
                      {isDup && !compact && (
                        <span className="ml-1.5 px-1.5 py-0.5 text-[10px] rounded bg-amber-200 dark:bg-amber-900 text-amber-900 dark:text-amber-200 font-sans font-semibold">
                          Dup
                        </span>
                      )}
                    </td>
                    <td className="px-2.5 py-1.5 border-r border-slate-200 dark:border-slate-800 whitespace-pre font-medium">
                      {row.name}
                    </td>
                    {!compact && (
                      <td className="px-2.5 py-1.5 border-r border-slate-200 dark:border-slate-800 whitespace-pre text-slate-600 dark:text-slate-300">
                        {row.email}
                      </td>
                    )}
                    <td className="px-2.5 py-1.5 border-r border-slate-200 dark:border-slate-800 whitespace-nowrap font-mono">
                      {row.phone}
                    </td>
                    <td className="px-2.5 py-1.5 border-r border-slate-200 dark:border-slate-800 whitespace-pre">
                      {row.city}
                    </td>
                    <td className="px-2.5 py-1.5 border-r border-slate-200 dark:border-slate-800 whitespace-nowrap font-mono">
                      {row.date}
                    </td>
                    <td className="px-2.5 py-1.5 text-right whitespace-nowrap font-semibold">
                      {row.amount}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Footer Tabs */}
        {!compact && (
          <div className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 font-semibold border border-slate-200 dark:border-slate-700">
                {viewMode === 'before' ? 'Raw_Export' : 'Cleaned_Leads'}
              </span>
              <span className="hidden sm:inline">Summary_Notes</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="sm:hidden text-[10px] font-medium text-primary/90">Swipe ↔</span>
              <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 font-medium">
                {viewMode === 'after' && <Check size={12} />}
                {viewMode === 'before' ? '5 rows · 1 duplicate' : '4 unique rows · Formatted'}
              </span>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (type === 'inventory') {
    const totalQty = INVENTORY_SAMPLE_ROWS.reduce((acc, r) => acc + r.qty, 0);
    return (
      <div className="w-full max-w-full min-w-0 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
        <div className="flex items-center justify-between gap-2 px-3 py-2 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200 min-w-0">
            <FileSpreadsheet size={15} className="text-primary shrink-0" />
            <span className="truncate">retail_inventory_sample.xlsx</span>
          </div>
          <span className="text-[10px] font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wide shrink-0">
            Excel Sheet
          </span>
        </div>
        <div className={`w-full max-w-full ${compact ? 'overflow-hidden' : 'sheet-scroll'}`}>
          <table className={`w-full text-left border-collapse ${compact ? 'text-[10px]' : 'text-xs min-w-[540px]'}`}>
            <thead>
              <tr className="bg-primary text-white font-semibold">
                <th className="px-2.5 py-2 border-r border-white/15">SKU</th>
                <th className="px-2.5 py-2 border-r border-white/15">Product Name</th>
                {!compact && <th className="px-2.5 py-2 border-r border-white/15">Category</th>}
                <th className="px-2.5 py-2 border-r border-white/15 text-right">Qty</th>
                <th className="px-2.5 py-2 border-r border-white/15 text-right">Value</th>
                <th className="px-2.5 py-2 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 tabular-nums">
              {INVENTORY_SAMPLE_ROWS.slice(0, compact ? 4 : 5).map((row, idx) => (
                <tr
                  key={row.sku}
                  className={idx % 2 === 1 ? 'bg-slate-50/70 dark:bg-slate-800/40' : 'bg-white dark:bg-slate-900'}
                >
                  <td className="px-2.5 py-1.5 font-mono text-slate-500 dark:text-slate-400 border-r border-slate-200 dark:border-slate-800 whitespace-nowrap">
                    {row.sku}
                  </td>
                  <td className="px-2.5 py-1.5 font-medium text-slate-800 dark:text-slate-200 border-r border-slate-200 dark:border-slate-800 whitespace-nowrap">
                    {row.item}
                  </td>
                  {!compact && (
                    <td className="px-2.5 py-1.5 text-slate-600 dark:text-slate-300 border-r border-slate-200 dark:border-slate-800">
                      {row.category}
                    </td>
                  )}
                  <td className="px-2.5 py-1.5 text-right font-mono text-slate-800 dark:text-slate-200 border-r border-slate-200 dark:border-slate-800">
                    {row.qty}
                  </td>
                  <td className="px-2.5 py-1.5 text-right font-semibold text-slate-800 dark:text-slate-200 border-r border-slate-200 dark:border-slate-800 whitespace-nowrap">
                    {row.total}
                  </td>
                  <td className="px-2.5 py-1.5 text-center whitespace-nowrap">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                        row.status === 'In Stock'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : row.status === 'Low Stock'
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                          : 'bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300'
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
              {!compact && (
                <tr className="bg-slate-100 dark:bg-slate-800 font-bold text-slate-900 dark:text-white border-t-2 border-slate-300 dark:border-slate-600">
                  <td className="px-2.5 py-2 border-r border-slate-200 dark:border-slate-700" colSpan={3}>
                    TOTAL (=SUM)
                  </td>
                  <td className="px-2.5 py-2 text-right font-mono border-r border-slate-200 dark:border-slate-700">
                    {totalQty}
                  </td>
                  <td className="px-2.5 py-2 text-right font-mono border-r border-slate-200 dark:border-slate-700">
                    ₹1,74,630
                  </td>
                  <td className="px-2.5 py-2 text-center text-[10px] font-medium text-slate-500 dark:text-slate-400">
                    5 SKUs
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {!compact && (
          <div className="sm:hidden px-3 py-1.5 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between text-[10px] font-medium text-slate-500 dark:text-slate-400">
            <span>Sheet: Inventory</span>
            <span className="text-primary">Swipe table ↔</span>
          </div>
        )}
      </div>
    );
  }

  if (type === 'sales-tracker') {
    return (
      <div className="w-full max-w-full min-w-0 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
        <div className="flex items-center justify-between gap-2 px-3 py-2 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-200 min-w-0">
            <FileSpreadsheet size={15} className="text-sky-600 dark:text-sky-400 shrink-0" />
            <span className="truncate">Q1_Sales_Tracker · Google Sheets</span>
          </div>
          <span className="text-[10px] font-medium text-sky-700 dark:text-sky-400 uppercase tracking-wide shrink-0">
            Organized
          </span>
        </div>
        <div className={`w-full max-w-full ${compact ? 'overflow-hidden' : 'sheet-scroll'}`}>
          <table className={`w-full text-left border-collapse ${compact ? 'text-[10px]' : 'text-xs min-w-[540px]'}`}>
            <thead>
              <tr className="bg-slate-800 dark:bg-slate-700 text-white font-semibold">
                <th className="px-2.5 py-2 border-r border-white/10">Order ID</th>
                <th className="px-2.5 py-2 border-r border-white/10">Date</th>
                <th className="px-2.5 py-2 border-r border-white/10">Client</th>
                {!compact && <th className="px-2.5 py-2 border-r border-white/10">Region</th>}
                <th className="px-2.5 py-2 border-r border-white/10 text-right">Amount</th>
                <th className="px-2.5 py-2 text-center">Payment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 tabular-nums">
              {SALES_TRACKER_ROWS.slice(0, compact ? 4 : 5).map((row, idx) => (
                <tr
                  key={row.ref}
                  className={idx % 2 === 1 ? 'bg-slate-50/70 dark:bg-slate-800/40' : 'bg-white dark:bg-slate-900'}
                >
                  <td className="px-2.5 py-1.5 font-mono text-slate-500 dark:text-slate-400 border-r border-slate-200 dark:border-slate-800 whitespace-nowrap">
                    {row.ref}
                  </td>
                  <td className="px-2.5 py-1.5 font-mono text-slate-600 dark:text-slate-300 border-r border-slate-200 dark:border-slate-800 whitespace-nowrap">
                    {row.date}
                  </td>
                  <td className="px-2.5 py-1.5 font-medium text-slate-800 dark:text-slate-200 border-r border-slate-200 dark:border-slate-800 whitespace-nowrap">
                    {row.client}
                  </td>
                  {!compact && (
                    <td className="px-2.5 py-1.5 text-slate-600 dark:text-slate-300 border-r border-slate-200 dark:border-slate-800">
                      {row.region}
                    </td>
                  )}
                  <td className="px-2.5 py-1.5 text-right font-semibold text-slate-800 dark:text-slate-200 border-r border-slate-200 dark:border-slate-800 whitespace-nowrap">
                    {row.value}
                  </td>
                  <td className="px-2.5 py-1.5 text-center whitespace-nowrap">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                        row.status === 'Paid'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : 'bg-sky-100 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300'
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!compact && (
          <div className="sm:hidden px-3 py-1.5 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between text-[10px] font-medium text-slate-500 dark:text-slate-400">
            <span>Sheet: Q1_Sales</span>
            <span className="text-primary">Swipe table ↔</span>
          </div>
        )}
      </div>
    );
  }

  // pdf-extract
  return (
    <div className="w-full max-w-full min-w-0 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
      <div className="flex items-center justify-between gap-2 px-3 py-2 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 min-w-0">
          <FileText size={14} className="text-rose-500 shrink-0" />
          <span className="shrink-0">Invoice.pdf</span>
          <ArrowRight size={12} className="text-slate-400 shrink-0" />
          <FileSpreadsheet size={14} className="text-emerald-600 dark:text-emerald-400 shrink-0" />
          <span className="truncate">Invoice_Table.xlsx</span>
        </div>
      </div>
      <div className={`w-full max-w-full ${compact ? 'overflow-hidden' : 'sheet-scroll'}`}>
        <table className={`w-full text-left border-collapse ${compact ? 'text-[10px]' : 'text-xs min-w-[500px]'}`}>
          <thead>
            <tr className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold border-b border-slate-200 dark:border-slate-700">
              <th className="px-2.5 py-2 border-r border-slate-200 dark:border-slate-700">#</th>
              <th className="px-2.5 py-2 border-r border-slate-200 dark:border-slate-700">Description</th>
              {!compact && <th className="px-2.5 py-2 border-r border-slate-200 dark:border-slate-700">HSN</th>}
              <th className="px-2.5 py-2 border-r border-slate-200 dark:border-slate-700 text-right">Qty</th>
              {!compact && <th className="px-2.5 py-2 border-r border-slate-200 dark:border-slate-700 text-right">Rate</th>}
              <th className="px-2.5 py-2 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800 tabular-nums">
            {PDF_EXTRACT_ROWS.map((row, idx) => (
              <tr
                key={row.line}
                className={idx % 2 === 1 ? 'bg-slate-50/70 dark:bg-slate-800/40' : 'bg-white dark:bg-slate-900'}
              >
                <td className="px-2.5 py-1.5 font-mono text-slate-400 border-r border-slate-200 dark:border-slate-800">
                  {row.line}
                </td>
                <td className="px-2.5 py-1.5 font-medium text-slate-800 dark:text-slate-200 border-r border-slate-200 dark:border-slate-800 whitespace-nowrap">
                  {row.desc}
                </td>
                {!compact && (
                  <td className="px-2.5 py-1.5 font-mono text-slate-500 border-r border-slate-200 dark:border-slate-800">
                    {row.hsn}
                  </td>
                )}
                <td className="px-2.5 py-1.5 text-right font-mono text-slate-700 dark:text-slate-300 border-r border-slate-200 dark:border-slate-800">
                  {row.qty}
                </td>
                {!compact && (
                  <td className="px-2.5 py-1.5 text-right font-mono text-slate-600 dark:text-slate-400 border-r border-slate-200 dark:border-slate-800 whitespace-nowrap">
                    {row.rate}
                  </td>
                )}
                <td className="px-2.5 py-1.5 text-right font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                  {row.amount}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!compact && (
        <div className="sm:hidden px-3 py-1.5 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between text-[10px] font-medium text-slate-500 dark:text-slate-400">
          <span>Sheet: Invoice_Table</span>
          <span className="text-primary">Swipe table ↔</span>
        </div>
      )}
    </div>
  );
}
