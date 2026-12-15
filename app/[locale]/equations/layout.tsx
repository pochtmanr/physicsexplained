import { SceneMessages } from "@/components/i18n/scene-messages";

/** Pages here render figures, which need the `scenes` messages. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return <SceneMessages>{children}</SceneMessages>;
}
