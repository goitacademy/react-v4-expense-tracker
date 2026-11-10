import { getCurrentUser } from "@/services/users";
import { ButtonLink } from "@/components/Button/ButtonLink";
import styles from "./UserMenu.module.css";

export async function UserMenu() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <div className={styles.menu}>
        <ButtonLink href="/login" variant="ghost">
          Log in
        </ButtonLink>
        <ButtonLink href="/register">Sign up</ButtonLink>
      </div>
    );
  }

  return (
    <div className={styles.menu}>
      <span className={styles.email}>{user.email}</span>
    </div>
  );
}
