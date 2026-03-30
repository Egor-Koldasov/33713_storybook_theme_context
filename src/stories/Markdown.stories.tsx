import type { Meta, StoryObj } from "@storybook/react-vite";
import { Markdown } from "@storybook/addon-docs/blocks";

const meta = {
  component: Markdown,
} satisfies Meta<typeof Markdown>;

export default meta;

type Story = StoryObj<typeof meta>;

export const BrokenMarkdownDemo: Story = {
  args: {
    children: `
[Link test](https://github.com/storybookjs/storybook/issues/33713#issuecomment-3879496724)

Code test:

\`\`\`typescript
const a = 1;
\`\`\`
    `,
  },
};
