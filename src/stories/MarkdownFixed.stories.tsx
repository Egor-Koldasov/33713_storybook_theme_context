import type { Meta, StoryObj } from "@storybook/react-vite";
import { MarkdownFixed } from "./MarkdownFixed";

const meta = {
  component: MarkdownFixed,
} satisfies Meta<typeof MarkdownFixed>;

export default meta;

type Story = StoryObj<typeof meta>;

export const FixedMarkdownDemo: Story = {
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
