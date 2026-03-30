import { useStorybookApi } from "storybook/manager-api";
import { convert, ThemeProvider, themes } from "storybook/theming";
import { Markdown } from "@storybook/addon-docs/blocks";

export interface Props {
  children: string;
}

function hasProperty<T extends object, K extends PropertyKey>(
  obj: T,
  key: K,
): obj is Extract<T, { [P in K]?: string }> {
  return key in obj;
}

export const MarkdownFixed = (props: Props) => {
  const themeName = useStorybookApi()?.getGlobals()?.theme; // not sure if this ever works within Story
  return (
    <ThemeProvider
      theme={convert(
        hasProperty(themes, themeName) ? themes[themeName] : themes.normal,
      )}
    >
      <Markdown {...props} />
    </ThemeProvider>
  );
};
