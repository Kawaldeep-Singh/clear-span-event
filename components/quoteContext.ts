"use client";
import { createContext, useContext } from "react";

export type QuoteSummary = { name: string; phone: string; eventType: string; city: string; startDate: string; endDate?: string; structureSize?: string; guests?: string; addOns: string[]; shortlist?: string; message?: string };
type QuoteContextValue = { openQuote: () => void; showThanks: (summary: QuoteSummary) => void };

export const QuoteContext = createContext<QuoteContextValue | null>(null);
export const useQuote = () => useContext(QuoteContext);
