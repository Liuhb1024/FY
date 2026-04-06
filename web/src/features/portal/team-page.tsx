import type { Metadata } from "next";
import Link from "next/link";

import { getPage } from "../../lib/api";
import {
  buildLocalizedPageMetadata,
  buildPageMetadata,
  getLocalizedPageText,
} from "../../lib/metadata";
import { getPortalCopy } from "../../lib/portal-copy";
import {
  getKeyValueItemsPropForLocale,
  getSectionProps,
  getStoryBlocksPropForLocale,
  getStringPropForLocale,
} from "../../lib/page-sections";
import type { SiteLocale } from "../../lib/site-locale";
import { getLocalePrefix, isEnglishLocale, toRouteLocale } from "../../lib/site-locale";

const defaultTeamSignals = {
  zh_CN: [
    { label: "阶段", value: "轻量展示" },
    { label: "定位", value: "信任层" },
    { label: "后续", value: "可扩展" },
  ],
  en_US: [
    { label: "Phase", value: "Lightweight" },
    { label: "Role", value: "Trust Layer" },
    { label: "Future", value: "Expandable" },
  ],
} as const;

const defaultTeamBlocks = {
  zh_CN: [
    {
      title: "当前策略",
      body: "保留团队入口，后续可以补核心成员卡片、品牌职责和舞台角色说明。",
    },
    {
      title: "后续可扩展",
      body: "如果后面确实需要，再从轻量成员表逐步长成完整人物与 IP 内容体系。",
    },
  ],
  en_US: [
    {
      title: "Current Strategy",
      body: "Keep a team entry point, but let it support brand trust rather than turning into a heavy people-management system too early.",
    },
    {
      title: "Future Growth",
      body: "If needed later, this lightweight member layer can still grow into a fuller people or IP structure.",
    },
  ],
} as const;

const defaultRoleBlocks = {
  zh_CN: [
    {
      title: "核心角色",
      body: "这页更适合轻量展示少量代表角色，让访客知道这是一支有组织、有分工、有训练状态的团队。",
    },
    {
      title: "集体形象",
      body: "重点不是罗列所有成员信息，而是让团队作为一个整体被感知到：节奏、协作和精神面貌。",
    },
  ],
  en_US: [
    {
      title: "Core Roles",
      body: "This page is best for showing a small set of representative roles so visitors can feel structure, division of responsibility and team discipline.",
    },
    {
      title: "Collective Image",
      body: "The focus is not on listing every member. It is on helping the team be perceived as a coordinated, trained and recognizable whole.",
    },
  ],
} as const;

const defaultRoutineBlocks = {
  zh_CN: [
    {
      title: "训练状态",
      body: "训练、排练和现场准备，会比静态履历更能说明这支团队的真实状态。",
    },
    {
      title: "日常气质",
      body: "青年、真实、集体感强，是团队形象页需要留下的最终印象。",
    },
  ],
  en_US: [
    {
      title: "Training State",
      body: "Rehearsal, preparation and live readiness say more about the team than static profile details.",
    },
    {
      title: "Daily Temperament",
      body: "Youthful, real and strongly collective should be the lasting impression of the team page.",
    },
  ],
} as const;

export async function getTeamPageMetadata(locale: SiteLocale): Promise<Metadata> {
  const page = await getPage("team");

  if (isEnglishLocale(locale)) {
    return buildLocalizedPageMetadata({
      page,
      pathname: "/en/team",
      locale,
      fallbackTitle: "Team Snapshot",
      fallbackDescription:
        "A lightweight trust layer showing the team’s organization, training rhythm and collective temperament.",
    });
  }

  return buildPageMetadata(page, "/team");
}

export async function TeamPortalPage({ locale }: { locale: SiteLocale }) {
  const isEnglish = isEnglishLocale(locale);
  const sectionLocale = toRouteLocale(locale);
  const localePrefix = getLocalePrefix(locale);
  const copy = getPortalCopy(locale).team;
  const page = await getPage("team");
  const heroProps = getSectionProps(page, "team-hero");
  const signalsProps = getSectionProps(page, "team-signals");
  const positioningProps = getSectionProps(page, "team-positioning");
  const rolesProps = getSectionProps(page, "team-roles");
  const routineProps = getSectionProps(page, "team-routine");
  const ctaProps = getSectionProps(page, "team-cta");

  const teamSignals = getKeyValueItemsPropForLocale(
    signalsProps,
    "signals",
    [...defaultTeamSignals[locale]],
    sectionLocale,
  );
  const teamBlocks = getStoryBlocksPropForLocale(
    positioningProps,
    "blocks",
    [...defaultTeamBlocks[locale]],
    sectionLocale,
  );
  const roleBlocks = getStoryBlocksPropForLocale(
    rolesProps,
    "blocks",
    [...defaultRoleBlocks[locale]],
    sectionLocale,
  );
  const routineBlocks = getStoryBlocksPropForLocale(
    routineProps,
    "blocks",
    [...defaultRoutineBlocks[locale]],
    sectionLocale,
  );

  return (
    <main className="page-shell inner-page-shell">
      <section className="inner-hero">
        <div>
          <p className="eyebrow">{copy.heroKicker}</p>
          <h1>{isEnglish ? getLocalizedPageText(page, "title", locale, copy.heroTitle) : page?.title ?? copy.heroTitle}</h1>
          <p className="contact-hero__subheadline">
            {getStringPropForLocale(
              heroProps,
              "subheadline",
              isEnglish ? copy.heroSubtitle : page?.subtitle ?? copy.heroSubtitle,
              sectionLocale,
            )}
          </p>
          <p className="inner-hero__summary">
            {getStringPropForLocale(
              heroProps,
              "summary",
              isEnglish
                ? getLocalizedPageText(
                    page,
                    "summary",
                    locale,
                    copy.heroSummary,
                  )
                : page?.summary ?? copy.heroSummary,
              sectionLocale,
            )}
          </p>
        </div>
        <div className="inner-hero__aside">
          <div className="aside-card">
            <span>{getStringPropForLocale(heroProps, "aside_label", copy.phaseLabel, sectionLocale)}</span>
            <strong>{getStringPropForLocale(heroProps, "aside_value", copy.phaseValue, sectionLocale)}</strong>
            <p>
              {getStringPropForLocale(
                heroProps,
                "aside_description",
                copy.phaseBody,
                sectionLocale,
              )}
            </p>
          </div>
        </div>
      </section>

      <section className="signal-band signal-band--compact">
        {teamSignals.map((item) => (
          <article className="signal-card" key={item.label}>
            <span>{item.label}</span>
            <strong>{item.value}</strong>
          </article>
        ))}
      </section>

      <section className="glass-panel contact-copy">
        <p className="eyebrow">{copy.positioningKicker}</p>
        <h2>
          {getStringPropForLocale(
            positioningProps,
            "headline",
            copy.positioningHeadline,
            sectionLocale,
          )}
        </h2>
        <p>
          {getStringPropForLocale(
            positioningProps,
            "body",
            copy.positioningBody,
            sectionLocale,
          )}
        </p>
        <div className="contact-points">
          {teamBlocks.map((item) => (
            <div key={item.title}>
              <span>{item.title}</span>
              <p>{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="brand-story-grid team-brand-grid">
        {roleBlocks.map((item) => (
          <article className="glass-panel story-panel" key={item.title}>
            <p className="eyebrow">{copy.coreRoleKicker}</p>
            <h2>{item.title}</h2>
            <p>{item.body}</p>
          </article>
        ))}
      </section>

      <section className="glass-panel team-routine-panel">
        <div className="section-header">
          <div>
            <p className="eyebrow">{copy.routineKicker}</p>
            <h2>
              {getStringPropForLocale(
                routineProps,
                "headline",
                copy.routineHeadline,
                sectionLocale,
              )}
            </h2>
          </div>
          <p className="section-body">
            {getStringPropForLocale(
              routineProps,
              "body",
              copy.routineBody,
              sectionLocale,
            )}
          </p>
        </div>
        <div className="scenario-grid">
          {routineBlocks.map((item, index) => (
            <article className="scenario-card" key={item.title}>
              <span className="scenario-card__index">{String(index + 1).padStart(2, "0")}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="conversion-band">
        <div className="conversion-band__copy">
          <p className="eyebrow">{copy.nextStepKicker}</p>
          <h2>
            {getStringPropForLocale(
              ctaProps,
              "headline",
              copy.nextStepHeadline,
              sectionLocale,
            )}
          </h2>
          <p>
            {getStringPropForLocale(
              ctaProps,
              "body",
              copy.nextStepBody,
              sectionLocale,
            )}
          </p>
        </div>
        <div className="conversion-band__actions">
          <Link
            className="primary-link"
            href={getStringPropForLocale(
              ctaProps,
              "primary_href",
              `${localePrefix}/contact` || "/contact",
              sectionLocale,
            )}
          >
              {getStringPropForLocale(
                ctaProps,
                "primary_label",
                copy.primaryCta,
                sectionLocale,
              )}
          </Link>
          <Link
            className="secondary-link"
            href={getStringPropForLocale(
              ctaProps,
              "secondary_href",
              isEnglish ? "/en/news?category=performance" : "/news",
              sectionLocale,
            )}
          >
              {getStringPropForLocale(
                ctaProps,
                "secondary_label",
                copy.secondaryCta,
                sectionLocale,
              )}
          </Link>
        </div>
      </section>
    </main>
  );
}
