/**
 * [INPUT]: @/lib/supabase/client createClient, @/components/ui/button Button,
 *          @/components/ui/progress Progress, @/lib/utils cn, lucide-react icons
 * [OUTPUT]: Dropzone component — drag-and-drop file upload to Supabase Storage
 * [POS]: blocks/ storage upload widget, handles drag/click upload with progress feedback
 * [PROTOCOL]: Update this header on change, then check CLAUDE.md
 */
"use client";

import { useCallback, useRef, useState } from "react";
import { Upload, CheckCircle, X, FileIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

type FileStatus = "pending" | "uploading" | "done" | "error";

interface TrackedFile {
  file: File;
  id: string;
  status: FileStatus;
  progress: number;
  error?: string;
}

interface DropzoneProps {
  bucket: string;
  maxSize?: number;
  accept?: string;
  onUpload?: (paths: string[]) => void;
  className?: string;
}

/* ------------------------------------------------------------------ */
/*  Constants                                                          */
/* ------------------------------------------------------------------ */

const DEFAULT_MAX_SIZE = 10 * 1024 * 1024; // 10 MB

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function generatePath(file: File): string {
  const ts = Date.now();
  const safe = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  return `${ts}-${safe}`;
}

/* ------------------------------------------------------------------ */
/*  Status icon                                                        */
/* ------------------------------------------------------------------ */

function StatusIcon({ status }: { status: FileStatus }) {
  switch (status) {
    case "done":
      return <CheckCircle className="size-4 text-green-500" />;
    case "error":
      return <X className="size-4 text-destructive" />;
    case "uploading":
      return <Upload className="size-4 animate-pulse text-primary" />;
    default:
      return <FileIcon className="size-4 text-muted-foreground" />;
  }
}

/* ------------------------------------------------------------------ */
/*  Dropzone                                                           */
/* ------------------------------------------------------------------ */

export function Dropzone({
  bucket,
  maxSize = DEFAULT_MAX_SIZE,
  accept,
  onUpload,
  className,
}: DropzoneProps) {
  const [dragging, setDragging] = useState(false);
  const [files, setFiles] = useState<TrackedFile[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  /* ---------- file validation ---------- */

  const validate = useCallback(
    (file: File): string | null => {
      if (file.size > maxSize) {
        return `File exceeds ${Math.round(maxSize / 1024 / 1024)}MB limit`;
      }
      return null;
    },
    [maxSize],
  );

  /* ---------- upload single file ---------- */

  const uploadFile = useCallback(
    async (tracked: TrackedFile): Promise<string | null> => {
      const path = generatePath(tracked.file);
      const supabase = createClient();

      setFiles((prev) =>
        prev.map((f) =>
          f.id === tracked.id ? { ...f, status: "uploading" as const, progress: 30 } : f,
        ),
      );

      const { error } = await supabase.storage.from(bucket).upload(path, tracked.file);

      if (error) {
        setFiles((prev) =>
          prev.map((f) =>
            f.id === tracked.id
              ? { ...f, status: "error" as const, progress: 0, error: error.message }
              : f,
          ),
        );
        return null;
      }

      setFiles((prev) =>
        prev.map((f) =>
          f.id === tracked.id ? { ...f, status: "done" as const, progress: 100 } : f,
        ),
      );
      return path;
    },
    [bucket],
  );

  /* ---------- process incoming files ---------- */

  const processFiles = useCallback(
    async (incoming: FileList | File[]) => {
      const arr = Array.from(incoming);
      const tracked: TrackedFile[] = arr.map((file) => {
        const err = validate(file);
        return {
          file,
          id: crypto.randomUUID(),
          status: err ? ("error" as const) : ("pending" as const),
          progress: 0,
          error: err ?? undefined,
        };
      });

      setFiles((prev) => [...prev, ...tracked]);

      const uploadable = tracked.filter((t) => t.status === "pending");
      const results = await Promise.all(uploadable.map(uploadFile));
      const paths = results.filter((p): p is string => p !== null);

      if (paths.length > 0) {
        onUpload?.(paths);
      }
    },
    [validate, uploadFile, onUpload],
  );

  /* ---------- drag handlers ---------- */

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(true);
  }, []);

  const onDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      if (e.dataTransfer.files.length > 0) {
        processFiles(e.dataTransfer.files);
      }
    },
    [processFiles],
  );

  const onInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files.length > 0) {
        processFiles(e.target.files);
        e.target.value = "";
      }
    },
    [processFiles],
  );

  /* ---------- remove file from list ---------- */

  const removeFile = useCallback((id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  }, []);

  /* ---------- render ---------- */

  return (
    <div className={cn("flex flex-col gap-3", className)}>
      {/* Drop area */}
      <div
        role="button"
        tabIndex={0}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") inputRef.current?.click();
        }}
        className={cn(
          "flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed p-8 text-center transition-colors cursor-pointer",
          dragging
            ? "border-primary bg-primary/5"
            : "border-muted-foreground/25 hover:border-muted-foreground/50",
        )}
      >
        <Upload className="size-8 text-muted-foreground" />
        <p className="text-sm text-muted-foreground">
          Drag &amp; drop files here, or click to browse
        </p>
        <p className="text-xs text-muted-foreground/60">
          Max {Math.round(maxSize / 1024 / 1024)}MB per file
        </p>
      </div>

      {/* Hidden input */}
      <input
        ref={inputRef}
        type="file"
        className="hidden"
        accept={accept}
        multiple
        onChange={onInputChange}
      />

      {/* File list */}
      {files.length > 0 && (
        <ul className="flex flex-col gap-2">
          {files.map((f) => (
            <li
              key={f.id}
              className="flex items-center gap-3 rounded-md border px-3 py-2 text-sm"
            >
              <StatusIcon status={f.status} />
              <span className="flex-1 truncate">{f.file.name}</span>
              {f.status === "uploading" && (
                <Progress value={f.progress} className="w-20" />
              )}
              {f.error && (
                <span className="text-xs text-destructive">{f.error}</span>
              )}
              <Button
                variant="ghost"
                size="icon-xs"
                icon={<X />}
                onClick={() => removeFile(f.id)}
                aria-label={`Remove ${f.file.name}`}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
