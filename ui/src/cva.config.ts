import { cx as join, type ClassValue } from "cva";
import { defineConfig } from "cva/config";
import { twMerge } from "tailwind-merge";

export const { cva, cx } = defineConfig({
  cx: (...classes: ClassValue[]) => twMerge(join(...classes)),
});
