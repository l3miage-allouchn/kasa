"use client";

import { useActionState } from "react";
import { loginAction } from "@/app/connexion/actions";
import styles from "./LoginForm.module.css";

/** Formulaire de connexion, avec un message si les identifiants sont incorrects. */
export default function LoginForm() {
  // state : dernière réponse du serveur. isPending : true pendant l'envoi.
  const [state, formAction, isPending] = useActionState(loginAction, {
    error: "",
    email: "",
  });

  return (
    <form action={formAction} className={styles.form}>
      <div className={styles.field}>
        <label htmlFor="email">Adresse email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={state.email}
          required
        />
      </div>

      <div className={styles.field}>
        <label htmlFor="password">Mot de passe</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
        />
      </div>

      {/* role="alert" : le message est lu tout de suite par les lecteurs d'écran. */}
      <p role="alert" className={styles.error}>
        {state.error}
      </p>

      <button type="submit" className={styles.button} disabled={isPending}>
        Se connecter
      </button>
    </form>
  );
}
