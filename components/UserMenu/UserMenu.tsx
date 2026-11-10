import { logoutAction } from "@/actions/auth";
import { getCurrentUser } from "@/services/users";
import { Button } from "@/components/Button/Button";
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
      <form action={logoutAction}>
        <Button variant="ghost" type="submit">
          Log out
        </Button>
      </form>
    </div>
  );
}
