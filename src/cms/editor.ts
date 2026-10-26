import {
  EXPERIMENTAL_TableFeature,
  type lexicalEditor,
} from "@payloadcms/richtext-lexical";

type EditorFeatures = NonNullable<
  NonNullable<Parameters<typeof lexicalEditor>[0]>["features"]
>;

/**
 * Rich text features for every editor in the CMS. Shared with the lesson
 * importer so Markdown from files converts with the same features (tables
 * are used in lessons: profit sheet, price lists, rules by state).
 */
export const editorFeatures: EditorFeatures = ({ defaultFeatures }) => [
  ...defaultFeatures,
  EXPERIMENTAL_TableFeature(),
];
