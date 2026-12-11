"use client";
import { PublicState } from "@/components/PublicState";
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) { return <PublicState kind="error" retry={reset} />; }
