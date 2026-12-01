"use client";

import { contactsData } from "@/data/contacts";
import { Container } from "@/components/layout/Container";

export function BankDetailsSection() {
  return (
    <section className="py-16 border-t border-border bg-surface/30">
      <Container>
        <h3 className="font-mono-tech text-sm text-(--accent) tracking-widest uppercase mb-6">
          Банковские реквизиты
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="border border-border bg-surface p-5">
            <p className="font-mono-tech text-sm text-muted-foreground mb-1">БАНК</p>
            <p className="text-sm text-foreground">{contactsData.company.bankDetails.bank}</p>
          </div>
          <div className="border border-border bg-surface p-5">
            <p className="font-mono-tech text-sm text-muted-foreground mb-1">РАСЧЁТНЫЙ СЧЁТ</p>
            <p className="font-mono-tech text-sm text-foreground break-all">
              {contactsData.company.bankDetails.account}
            </p>
          </div>
          <div className="border border-border bg-surface p-5">
            <p className="font-mono-tech text-sm text-muted-foreground mb-1">БИК / SWIFT</p>
            <p className="font-mono-tech text-sm text-foreground">
              {contactsData.company.bankDetails.bic}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
