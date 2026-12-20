import { Button } from "@ui";
import { fullName, genderLabel, type User } from "./user";

export function UserCard({ user, onOpen }: { user: User; onOpen: () => void }) {
  return (
    <Button variant="secondary" className="user-card" onClick={onOpen}>
      <img src={user.picture.large} alt="" width={144} height={144} />
      <span className="user-name">{fullName(user)}</span>
      <span className="user-summary">
        <span className="user-gender" data-gender={user.gender}>
          {genderLabel(user)}
        </span>
        <span>Возраст: {user.dob.age}</span>
      </span>
      <span className="user-info">
        {user.location.country}, {user.location.city}
      </span>
      <span className="user-info">{user.email}</span>
    </Button>
  );
}
