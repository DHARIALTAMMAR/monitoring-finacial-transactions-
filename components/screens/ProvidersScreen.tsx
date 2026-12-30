"use client";

import { useState } from "react";
import { ProviderForm } from "@/components/courses/ProviderForm";
import { BackLink } from "@/components/ui/BackLink";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ConfirmButton } from "@/components/ui/ConfirmButton";
import { Loading } from "@/components/ui/Loading";
import { PageHeader } from "@/components/ui/PageHeader";
import { useI18n } from "@/lib/i18n";
import { deleteProvider, useCourses, useIsHead, useProviders } from "@/lib/store";

export function ProvidersScreen() {
  const { t } = useI18n();
  const isHead = useIsHead();
  const providers = useProviders();
  const courses = useCourses();
  const [editing, setEditing] = useState("");
  const [added, setAdded] = useState(0);
  if (!providers || !courses) return <Loading />;
  return (
    <>
      <BackLink href="/courses">{t.course.back}</BackLink>
      <PageHeader title={t.provider.title} intro={t.provider.intro} />
      <Card title={t.provider.add}>
        {/* The key empties the box after each save. */}
        <ProviderForm key={added} others={providers} onDone={() => setAdded((n) => n + 1)} />
      </Card>
      <Card title={t.provider.title} aside={<b className="count">{providers.length}</b>}>
        <ul className="rows">
          {providers.map((provider) => {
            const used = courses.filter((c) => c.providerId === provider.id).length;
            if (editing === provider.id) {
              return <li key={provider.id}><ProviderForm provider={provider} others={providers} onDone={() => setEditing("")} /></li>;
            }
            return (
              <li key={provider.id}>
                <div><strong>{provider.name}</strong><span className="sub">{t.provider.courses}: {used}</span></div>
                <div className="actions">
                  <Button onClick={() => setEditing(provider.id)}>{t.provider.edit}</Button>
                  {isHead && used === 0 && <ConfirmButton label={t.detail.remove} question={t.provider.removeAsk} onConfirm={() => deleteProvider(provider.id)} />}
                </div>
              </li>
            );
          })}
        </ul>
        {isHead && <p className="sub">{t.provider.inUse}</p>}
      </Card>
    </>
  );
}
