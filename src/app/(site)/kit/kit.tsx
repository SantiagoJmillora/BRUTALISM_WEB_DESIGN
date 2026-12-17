"use client";

import { useState } from "react";
import mova from "@/assets/images/projects/mova/card.jpg";
import plaza from "@/assets/images/projects/plaza-de-la-libertad/card.jpg";
import Image from "next/image";
import hero from "@/assets/images/home/hero-photo.jpg";
import {
  ImageReveal,
  LineReveal,
  ParallaxLayer,
  RowsReveal,
} from "@/components/motion/reveal";
import { Accordion } from "@/components/ui/accordion";
import { Alert } from "@/components/ui/alert";
import { Button, ButtonLink } from "@/components/ui/button";
import {
  ChoiceChips,
  DaySlots,
  FilterChip,
  TimeSlots,
} from "@/components/ui/choice";
import { ConceptNotice } from "@/components/ui/concept-notice";
import { SelectField, TextareaField, TextField } from "@/components/ui/field";
import { ArchiveRow, FeaturedCard } from "@/components/ui/project-card";
import { SpecList } from "@/components/ui/spec-list";
import { TextLink } from "@/components/ui/text-link";

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="col-span-full flex flex-col gap-6 border-t-default border-ink pt-6">
      <h2 className="type-heading-2">{title}</h2>
      {children}
    </section>
  );
}

export function Kit() {
  const [type, setType] = useState<string | null>("house");
  const [day, setDay] = useState<string | null>("18");
  const [time, setTime] = useState<string | null>("10:00");
  const [message, setMessage] = useState("");

  return (
    <div className="page-grid gap-y-12 pt-[calc(var(--layout-nav-height)+var(--space-12))] pb-(--space-section)">
      <h1 className="col-span-full type-heading-1">Component kit</h1>

      <Section title="Button">
        <div className="flex flex-col gap-4 md:w-span-4">
          <ButtonLink href="#" trailing="→" block>
            Book a consultation
          </ButtonLink>
          <Button variant="secondary" block>
            ← Back
          </Button>
          <Button variant="danger" block>
            Yes, cancel and notify
          </Button>
          <Button disabled block trailing="→">
            Continue
          </Button>
        </div>
        <div
          data-surface="dark"
          className="flex flex-col gap-4 bg-ink p-4 md:w-span-4"
        >
          <ButtonLink href="#" surface="dark" trailing="→" block>
            Book a consultation
          </ButtonLink>
          <Button variant="secondary" surface="dark" block>
            ← Back
          </Button>
        </div>
      </Section>

      <Section title="Link">
        <p className="flex gap-6">
          <TextLink href="#">View project →</TextLink>
          <TextLink href="#" size="small">
            Photo credits →
          </TextLink>
        </p>
      </Section>

      <Section title="Input">
        <div className="grid gap-6 md:grid-cols-2">
          <TextField
            label="Email"
            placeholder="name@example.com"
            type="email"
          />
          <TextField
            label="Email"
            defaultValue="ana@"
            error="Enter a valid email, like name@example.com"
          />
          <SelectField
            label="Project type"
            placeholder="Choose one"
            defaultValue=""
          >
            <option value="house">House</option>
          </SelectField>
          <TextField label="Email" placeholder="name@example.com" disabled />
          <TextareaField
            label="Message (optional)"
            placeholder="A few words about the project"
            maxLength={280}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />
        </div>
      </Section>

      <Section title="Chip · Slot">
        <ChoiceChips
          name="kit-type"
          legend="Project type"
          value={type}
          onChange={setType}
          options={[
            { value: "house", label: "House" },
            { value: "housing", label: "Housing development" },
            { value: "public", label: "Public space" },
            { value: "other", label: "Other", disabled: true },
          ]}
        />
        <DaySlots
          name="kit-day"
          legend="Day"
          value={day}
          onChange={setDay}
          options={[
            { value: "18", label: "Tue 18", weekday: "Tue", day: "18" },
            { value: "19", label: "Wed 19", weekday: "Wed", day: "19" },
            {
              value: "20",
              label: "Thu 20",
              weekday: "Thu",
              day: "20",
              disabled: true,
            },
          ]}
        />
        <TimeSlots
          name="kit-time"
          legend="Time"
          value={time}
          onChange={setTime}
          options={[
            { value: "09:00", label: "09:00" },
            { value: "10:00", label: "10:00" },
            {
              value: "11:00",
              label: "11:00",
              disabled: true,
              srLabel: "(taken)",
            },
            { value: "14:00", label: "14:00" },
          ]}
        />
        <p className="flex flex-wrap gap-2">
          <FilterChip href="#" selected>
            All 26
          </FilterChip>
          <FilterChip href="#" selected={false}>
            Public space
          </FilterChip>
        </p>
      </Section>

      <Section title="Spec row · Accordion">
        <div className="grid gap-6 md:grid-cols-2">
          <SpecList
            items={[
              { label: "Location", value: "Medellín, Colombia" },
              { label: "Type", value: "Civic + public space" },
            ]}
            closed
          />
          <div data-surface="dark" className="bg-ink p-4">
            <SpecList
              surface="dark"
              items={[
                {
                  label: "WAF 2024",
                  value: "Category Winner — Hospital Tatamá",
                },
                { label: "Since 2006", value: "Medellín, Colombia" },
              ]}
            />
          </div>
          <Accordion title="Project data" openFrom="lg">
            <SpecList
              items={[{ label: "Location", value: "Medellín, Colombia" }]}
            />
          </Accordion>
        </div>
      </Section>

      <Section title="Alert · Concept notice">
        <div className="flex flex-col gap-4 md:w-span-6">
          <Alert kind="error">Please check 1 field.</Alert>
          <Alert kind="error">
            That time was just booked. Please pick another — your details are
            saved.
          </Alert>
          <Alert kind="success">Slots added</Alert>
          <ConceptNotice />
        </div>
      </Section>

      <Section title="Motion">
        <div
          className="relative h-[70vh] overflow-hidden bg-ink"
          data-testid="p1"
        >
          <ParallaxLayer speed="photo" className="absolute inset-0">
            <Image
              src={hero}
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
            />
          </ParallaxLayer>
          <ParallaxLayer
            speed="type"
            fadeUntil={0.6}
            className="absolute inset-x-4 bottom-8"
          >
            <p className="type-display-l text-paper">Parallax P1</p>
          </ParallaxLayer>
        </div>
        <LineReveal
          as="h3"
          className="type-heading-1"
          lines={["Line reveal,", "one line at a time."]}
        />
        <RowsReveal>
          <SpecList items={[{ label: "Row", value: "One" }]} />
          <SpecList items={[{ label: "Row", value: "Two" }]} />
          <SpecList items={[{ label: "Row", value: "Three" }]} />
        </RowsReveal>
        <ImageReveal
          className="aspect-4/5 md:w-span-4"
          parallax={{ range: 10, scale: 1.2 }}
        >
          <Image
            src={plaza}
            alt="Plaza de la Libertad"
            fill
            sizes="(width >= 48rem) 40vw, 100vw"
            className="object-cover"
          />
        </ImageReveal>
      </Section>

      <Section title="Project card">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <FeaturedCard
            href="#"
            index="01"
            name="Plaza de la Libertad"
            meta="Medellín · Civic + public space"
            image={{ src: plaza, alt: "Plaza de la Libertad" }}
            sizes="(width >= 64rem) 30vw, 100vw"
          />
          <FeaturedCard
            href="#"
            index="02"
            name="MOVA"
            meta="Medellín · ArchDaily BOTY 2025 finalist"
            image={{ src: mova, alt: "MOVA" }}
            sizes="(width >= 64rem) 30vw, 100vw"
          />
        </div>
        <div>
          <ArchiveRow
            href="#"
            index="11"
            name="Distrito Vera"
            city="Medellín"
          />
          <ArchiveRow href="#" index="12" name="Obra19" city="Medellín" />
        </div>
      </Section>
    </div>
  );
}
