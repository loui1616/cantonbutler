import { servicePages } from "@/data/services";
import { cities, site } from "@/data/site";
import { getExperiences, getGuides } from "@/lib/content";
import { getPlaces } from "@/lib/places";

export const dynamic = "force-static";

function line(title: string, path: string, description: string) {
  return `- [${title}](${site.url}${path}): ${description.replace(/\s+/g, " ").trim()}`;
}

export function GET() {
  const guides = getGuides();
  const experiences = getExperiences();
  const places = getPlaces();

  const body = [
    `# ${site.name}`,
    "",
    `> ${site.entitySentence}`,
    "",
    "## Prices",
    `- Trip design: from $${site.prices.tripDesign.from} to $${site.prices.tripDesign.to}, once`,
    `- Day butler: from $${site.prices.dayButler.from} to $${site.prices.dayButler.to}, per day`,
    `- Remote support: $${site.prices.remote.amount} per case`,
    "",
    "## Area served",
    "Guangzhou, Foshan, Shenzhen, Macau. Hong Kong is outside the service area. A guide is not a hosted day.",
    "",
    "## Services",
    ...servicePages.map((service) => line(service.title, service.href, service.lede)),
    "",
    "## City guides",
    ...places.map((place) => line(place.title, `/places/${place.slug}/`, place.description)),
    "",
    "## Experiences",
    ...cities.map((city) => line(city.h1, `/experiences/${city.slug}/`, city.lede)),
    ...experiences.map((item) =>
      line(item.title, `/experiences/${item.city}/${item.slug}/`, item.description),
    ),
    "",
    "## Guides",
    ...guides.map((guide) => line(guide.title, `/guides/${guide.slug}/`, guide.description)),
    "",
    "## Other pages",
    line("Home", "/", site.entitySentence),
    line("Prices", "/pricing/", "Published fees. The traveler pays venues and the host's accompanying costs."),
    line("About", "/about/", "The host for the day, and how the day is worked."),
    line("Book", "/book/", "How to write. The site does not store the note."),
    line("Privacy", "/privacy/", "What the site does with a note."),
    line("Terms", "/terms/", "The terms of the service."),
    "",
    "## Contact",
    `Email: ${site.email}`,
    site.whatsappE164 ? `WhatsApp: ${site.whatsappDisplay} (https://wa.me/${site.whatsappE164})` : "",
    site.wechatUrl ? `WeChat: ${site.wechatName} (${site.wechatUrl})` : "",
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
