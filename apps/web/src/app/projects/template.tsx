// A template (unlike a layout) is re-mounted on every navigation, so the entrance
// animation in globals.css (.page-enter) replays each time this section is opened.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
