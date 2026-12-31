"use client";

import { useState, type FormEvent } from "react";
import { store } from "@/data/client";
import type { AdminPerson } from "@/data/types";
import { useChange } from "@/data/use-change";
import { useLoad } from "@/data/use-load";
import { Field } from "../field";
import { LoadFailed, Loading } from "../load-state";
import { useUser } from "../session";
import { ConfirmButton } from "./confirm-button";

export function AdminTeam() {
  const { data, failed, reload } = useLoad("admins", () => store.admin.admins());
  const [email, setEmail] = useState("");
  const [unknown, setUnknown] = useState(false);
  const { busy, run, problem } = useChange(reload);

  function add(event: FormEvent) {
    event.preventDefault();
    run(async () => {
      const added = await store.admin.addAdmin(email.trim());
      setUnknown(!added);
      if (added) setEmail("");
    });
  }

  return (
    <>
      <h1>Admins</h1>
      <p className="muted">An admin can change everything in this panel, so add only people you trust.</p>
      <form className="panel add-admin" onSubmit={add}>
        <Field id="admin-email" label="Google email" error={unknown ? "Nobody has signed in to Sajharo with this email yet. Ask them to sign in once, then add them." : undefined}>
          <input type="email" required value={email} onChange={(event) => setEmail(event.target.value)} />
        </Field>
        <button type="submit" className="button" disabled={busy}>
          Add admin
        </button>
        {problem}
      </form>
      {failed ? (
        <LoadFailed what="admins" retry={reload} />
      ) : !data ? (
        <Loading what="admins" />
      ) : (
        <ul className="rows">
          {data.map((person) => (
            <PersonRow key={person.id} person={person} reload={reload} />
          ))}
        </ul>
      )}
    </>
  );
}

function PersonRow({ person, reload }: { person: AdminPerson; reload: () => void }) {
  const user = useUser();
  const { busy, run, problem } = useChange(reload);
  return (
    <li className="row">
      <h2 className="row-main">{person.email}</h2>
      {person.id === user?.id ? (
        <span className="muted">This is you</span>
      ) : (
        <div className="actions">
          <ConfirmButton disabled={busy} onConfirm={() => run(() => store.admin.removeAdmin(person.id))} />
        </div>
      )}
      {problem}
    </li>
  );
}
