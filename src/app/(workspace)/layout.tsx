import { WorkspaceChrome } from "@/components/layout/workspace-chrome";

export default function WorkspaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <WorkspaceChrome>{children}</WorkspaceChrome>;
}
