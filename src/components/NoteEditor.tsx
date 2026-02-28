import { useEffect } from "react";
import {
  CodeIcon,
  FontBoldIcon,
  FontItalicIcon,
  ListBulletIcon,
  QuoteIcon,
  RowsIcon,
  StrikethroughIcon,
} from "@radix-ui/react-icons";
import StarterKit from "@tiptap/starter-kit";
import { CharacterCount } from "@tiptap/extensions/character-count";
import { useEditor, EditorContent } from "@tiptap/react";
import { ToolbarButton } from "./ToolbarButton";
import { ToolbarDivider } from "./ToolbarDivider";

interface NoteEditorProps {
  content: string;
  onChange: (content: string) => void;
}

const CHAR_LIMIT = 255;
const ICON_CLASSNAME = "size-[1.125rem]";

export const NoteEditor = ({ content, onChange }: NoteEditorProps) => {
  const editor = useEditor(
    {
      extensions: [
        StarterKit,
        CharacterCount.configure({
          limit: CHAR_LIMIT,
        }),
      ],
      content,
      editorProps: {
        attributes: {
          class:
            "min-h-[12rem] w-full rounded border-0 p-4 text-base text-gray-800 antialiased placeholder:text-gray-400 focus:outline-none prose prose-sm max-w-none prose-headings:font-semibold prose-headings:text-gray-900 prose-p:leading-relaxed prose-p:my-2 prose-ul:my-2 prose-ol:my-2 prose-li:my-0.5 prose-blockquote:border-l-4 prose-blockquote:border-l-gray-500 prose-blockquote:bg-gray-50/50 prose-blockquote:pl-4 prose-blockquote:py-0.5 prose-blockquote:not-italic prose-pre:bg-gray-200/80 prose-pre:border prose-pre:border-gray-300 prose-pre:rounded-lg prose-pre:py-3 prose-pre:px-4 prose-pre:shadow-sm prose-code:rounded prose-code:bg-blue-100 prose-code:px-1 prose-code:py-0.5 prose-code:before:content-none prose-code:after:content-none",
        },
      },
      onUpdate: ({ editor }) => {
        onChange(editor.getHTML());
      },
    },
    [content, onChange]
  );

  useEffect(() => {
    if (editor && content !== editor.getHTML()) {
      editor.commands.setContent(content, { emitUpdate: false });
    }
  }, [content, editor]);

  return (
    <div className="mt-4 flex flex-col gap-2">
      <div className="rounded border border-gray-100 bg-gray-50/50">
        {editor && (
          <div
            className="flex flex-wrap items-center gap-0.5 border-b border-gray-200 bg-gray-100/80 p-1.5"
            role="toolbar"
            aria-label="Text formatting"
          >
            <ToolbarButton
              onClick={() => editor.chain().focus().toggleBold().run()}
              isActive={editor.isActive("bold")}
              title="Bold"
            >
              <FontBoldIcon className={ICON_CLASSNAME} />
            </ToolbarButton>
            <ToolbarButton
              onClick={() => editor.chain().focus().toggleItalic().run()}
              isActive={editor.isActive("italic")}
              title="Italic"
            >
              <FontItalicIcon className={ICON_CLASSNAME} />
            </ToolbarButton>
            <ToolbarButton
              onClick={() => editor.chain().focus().toggleStrike().run()}
              isActive={editor.isActive("strike")}
              title="Strikethrough"
            >
              <StrikethroughIcon className={ICON_CLASSNAME} />
            </ToolbarButton>
            <ToolbarDivider />
            <ToolbarButton
              onClick={() => editor.chain().focus().toggleBulletList().run()}
              isActive={editor.isActive("bulletList")}
              title="Bullet list"
            >
              <ListBulletIcon className={ICON_CLASSNAME} />
            </ToolbarButton>
            <ToolbarButton
              onClick={() => editor.chain().focus().toggleOrderedList().run()}
              isActive={editor.isActive("orderedList")}
              title="Numbered list"
            >
              <RowsIcon className={ICON_CLASSNAME} />
            </ToolbarButton>
            <ToolbarDivider />
            <ToolbarButton
              onClick={() => editor.chain().focus().toggleCodeBlock().run()}
              isActive={editor.isActive("codeBlock")}
              title="Code block"
            >
              <CodeIcon className={ICON_CLASSNAME} />
            </ToolbarButton>
            <ToolbarButton
              onClick={() => editor.chain().focus().toggleBlockquote().run()}
              isActive={editor.isActive("blockquote")}
              title="Quote"
            >
              <QuoteIcon className={ICON_CLASSNAME} />
            </ToolbarButton>
          </div>
        )}
        <div className="relative note-editor">
          <EditorContent editor={editor} />
          <p
            className="absolute bottom-2 right-3 pointer-events-none text-xs text-gray-500"
            aria-live="polite"
          >
            {editor?.storage.characterCount?.characters?.()}/{CHAR_LIMIT}
          </p>
        </div>
      </div>
    </div>
  );
};
