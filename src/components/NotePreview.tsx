import DOMPurify from "dompurify";

interface NotePreviewProps {
  content: string;
}

export const NotePreview = ({ content }: NotePreviewProps) => (
  <div
    className="note-preview w-full pt-4 px-4 prose prose-sm max-w-none text-sm text-gray-900"
    dangerouslySetInnerHTML={{
      __html: DOMPurify.sanitize(content, {
        ALLOWED_TAGS: [
          "p",
          "br",
          "ul",
          "ol",
          "li",
          "blockquote",
          "pre",
          "code",
          "strong",
          "em",
          "s",
        ],
      }),
    }}
  />
);
