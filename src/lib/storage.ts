"use client";

import type { ProgressState, SessionSummary } from "./types";

const KEY = "yos-progress-v1";

function read(): ProgressState {
  if (typeof window === "undefined") {
    return { sessions: [], bookmarks: [], wrong: [] };
  }
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { sessions: [], bookmarks: [], wrong: [] };
    const p = JSON.parse(raw) as ProgressState;
    return {
      sessions: p.sessions ?? [],
      bookmarks: p.bookmarks ?? [],
      wrong: p.wrong ?? [],
    };
  } catch {
    return { sessions: [], bookmarks: [], wrong: [] };
  }
}

function write(p: ProgressState) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(p));
}

export function getProgress(): ProgressState {
  return read();
}

export function toggleBookmark(id: number): boolean {
  const p = read();
  if (p.bookmarks.includes(id)) {
    p.bookmarks = p.bookmarks.filter((x) => x !== id);
  } else {
    p.bookmarks = [id, ...p.bookmarks];
  }
  write(p);
  return p.bookmarks.includes(id);
}

export function isBookmarked(id: number): boolean {
  return read().bookmarks.includes(id);
}

export function removeBookmark(id: number) {
  const p = read();
  p.bookmarks = p.bookmarks.filter((x) => x !== id);
  write(p);
}

export function addWrong(id: number) {
  const p = read();
  if (!p.wrong.includes(id)) p.wrong = [id, ...p.wrong];
  write(p);
}

export function removeWrong(id: number) {
  const p = read();
  p.wrong = p.wrong.filter((x) => x !== id);
  write(p);
}

export function clearWrong() {
  const p = read();
  p.wrong = [];
  write(p);
}

export function clearBookmarks() {
  const p = read();
  p.bookmarks = [];
  write(p);
}

export function saveSession(s: SessionSummary) {
  const p = read();
  p.sessions = [s, ...p.sessions].slice(0, 100);
  write(p);
}

export function getSessions(): SessionSummary[] {
  return read().sessions;
}

export function deleteSession(id: string) {
  const p = read();
  p.sessions = p.sessions.filter((s) => s.id !== id);
  write(p);
}
