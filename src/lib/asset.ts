/** Adds the base path, which next/image and metadata URLs don't get automatically. */
export const asset = (path: string) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
