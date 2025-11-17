import {
  Heading,
  Text,
  RevealFx,
  Column,
  Badge,
  Row,
  Schema,
  Meta,
  Avatar,
  Flex,
} from "@once-ui-system/core";
import { home, person, baseURL, gallery } from "@/resources";
import GalleryView from "@/components/gallery/GalleryView";
import Aurora from "@/components/Aurora";

export async function generateMetadata() {
  return Meta.generate({
    title: home.title,
    description: home.description,
    baseURL: baseURL,
    path: home.path,
    image: home.image,
  });
}

export default function Home() {
  return (
    <>
      <div style={{ position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh", zIndex: 0 }}>
        <Aurora
          colorStops={["#3A29FF", "#FF94B4", "#FF3232"]}
          blend={0.5}
          amplitude={1.0}
          speed={0.5}
        />
      </div>
      <Flex fillWidth position="relative" style={{ minHeight: "100vh", zIndex: 1 }}>
        <Column maxWidth="l" gap="xl" paddingY="12" horizontal="center" style={{ position: "relative", zIndex: 1 }}>
        <Schema
          as="webPage"
          baseURL={baseURL}
          path={home.path}
          title={home.title}
          description={home.description}
          image={`/api/og/generate?title=${encodeURIComponent(home.title)}`}
          author={{
            name: person.name,
            url: `${baseURL}${gallery.path}`,
            image: `${baseURL}${person.avatar}`,
          }}
        />
        <Column fillWidth horizontal="center" gap="m" marginBottom="xl">
          <Column maxWidth="s" horizontal="center" align="center">
            <RevealFx
              fillWidth
              horizontal="center"
              paddingTop="16"
              paddingBottom="32"
              paddingLeft="12"
            >
              <Avatar
                src={person.avatar}
                size="xl"
                style={{ 
                  marginBottom: "var(--static-space-24)",
                  width: "200px",
                  height: "200px"
                }}
              />
            </RevealFx>
            <RevealFx translateY="4" fillWidth horizontal="center" paddingBottom="24">
              <Heading wrap="balance" variant="display-strong-l">
                {home.headline}
              </Heading>
            </RevealFx>
            <RevealFx translateY="8" delay={0.2} fillWidth horizontal="center" paddingBottom="16">
              <Text wrap="balance" onBackground="neutral-weak" variant="heading-default-l" style={{ textAlign: "center" }}>
                Photographe professionnel basé dans le Grand Est, spécialisé en sport, événements, immobilier et portraits.
              </Text>
            </RevealFx>
            <RevealFx translateY="8" delay={0.3} fillWidth horizontal="center" paddingBottom="16">
              <Text wrap="balance" onBackground="neutral-weak" variant="body-default-l" style={{ textAlign: "center" }}>
                Je capture les moments forts avec précision et émotion.
              </Text>
            </RevealFx>
            <RevealFx translateY="8" delay={0.4} fillWidth horizontal="center" paddingBottom="32">
              <Text wrap="balance" onBackground="neutral-weak" variant="body-default-m" style={{ textAlign: "center" }}>
                DM sur Instagram pour toute demande de prestation.
              </Text>
            </RevealFx>
            {home.featured.display && (
              <RevealFx
                fillWidth
                horizontal="center"
                paddingBottom="32"
                paddingLeft="12"
                delay={0.5}
              >
                <Badge
                  background="brand-alpha-weak"
                  paddingX="12"
                  paddingY="4"
                  onBackground="neutral-strong"
                  textVariant="label-default-s"
                  arrow={false}
                  href={home.featured.href}
                >
                  <Row paddingY="2">{home.featured.title}</Row>
                </Badge>
              </RevealFx>
            )}
          </Column>
        </Column>
        <RevealFx translateY="16" delay={0.6} fillWidth>
          <GalleryView />
        </RevealFx>
        </Column>
      </Flex>
    </>
  );
}
